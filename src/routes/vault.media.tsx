import { VaultDeleteButton } from "@/components/vault/VaultDeleteButton";
import { createFileRoute } from "@tanstack/react-router";
import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Image as ImageIcon,
  Plus,
  Eye,
  EyeOff,
  Search,
  Copy,
  Check,
  ExternalLink,
  Upload,
  Play,
  Film,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  FLAT_FIELDS,
  buildAssignedRoute,
  buildMediaLiveDetailUrl,
  getVaultMedia,
  saveVaultMedia,
  deleteVaultMedia,
  getVaultPages,
  getUsedMediaCodes,
  getAvailable4DigitCode,
  buildDynamicMediaCode,
  subscribeToVaultStore,
  type VaultMediaItem,
  type VaultPageItem,
} from "@/lib/vault-store";
import { PairedBoxesEditor, type KeyValuePair } from "@/components/vault/PairedBoxesEditor";
import { processMediaUpload, type SizedMediaResult } from "@/lib/media-sizing";
import { publishInlineMedia, uploadToCloudStorage } from "@/lib/cloud-storage";
import { queueMediaCleanup, retryPendingMediaCleanup, runMediaCleanup } from "@/lib/media-cleanup";
import { extFromMediaSrc, managedMediaFromUrl } from "@/lib/managed-media";
import { retryContentSave, waitForPublishedContentSave } from "@/lib/published-store";
import { resolveVideoPoster, useResolvedMediaSrc } from "@/lib/local-media-db";
import { findDuplicateImageInProject } from "@/lib/media-duplicate";
import { videoWatchMedia } from "@/lib/video-seo";
import { mediaUsageUrl } from "@/lib/media-usage-url";

export const Route = createFileRoute("/vault/media")({
  component: VaultMediaView,
});

const ITEMS_PER_PAGE = 24;

function VaultMediaView() {
  const [mediaList, setMediaList] = useState<VaultMediaItem[]>([]);
  const [pages, setPages] = useState<VaultPageItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [fieldFilter, setFieldFilter] = useState("all");
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "visible" | "hidden">("all");
  const [projectFilter, setProjectFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [showAddModal, setShowAddModal] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // New media modal state
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ percent: number; message: string } | null>(
    null,
  );
  const [savingMedia, setSavingMedia] = useState(false);
  const [deletingMediaId, setDeletingMediaId] = useState<string | null>(null);
  const [newSizedMedia, setNewSizedMedia] = useState<SizedMediaResult | null>(null);
  const [newExternalUrl, setNewExternalUrl] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newTitleFa, setNewTitleFa] = useState("");
  const [newCaption, setNewCaption] = useState("");
  const [newCaptionFa, setNewCaptionFa] = useState("");
  const [newUsageUrl, setNewUsageUrl] = useState("");
  const [newField, setNewField] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newProject, setNewProject] = useState("");
  const [newPairs, setNewPairs] = useState<KeyValuePair[]>([]);

  const refreshData = () => {
    setMediaList(getVaultMedia());
    setPages(getVaultPages());
  };

  useEffect(() => {
    refreshData();
    void retryPendingMediaCleanup().catch((error) => {
      console.warn("Pending media cleanup will retry on the next Vault visit:", error);
    });
    return subscribeToVaultStore(() => {
      refreshData();
    });
  }, []);

  // Pages hierarchy for cascading dropdowns
  // 1. Fields: pages with no parentRoute
  const fieldPages = useMemo(() => {
    return pages.filter((p) => !p.parentRoute);
  }, [pages]);

  const projectPageOptions = useMemo(() => {
    const pageByRoute = new Map(
      pages.map((page) => [page.route.toLowerCase().replace(/\/+$/, ""), page]),
    );
    const routes = new Set(
      mediaList
        .filter((media) => fieldFilter === "all" || media.field.toLowerCase() === fieldFilter)
        .map((media) => media.assignedRoute.toLowerCase().replace(/\/+$/, ""))
        .filter(Boolean),
    );
    return [...routes]
      .map((route) => {
        const page = pageByRoute.get(route);
        const parent = page?.parentRoute
          ? pageByRoute.get(page.parentRoute.toLowerCase().replace(/\/+$/, ""))
          : undefined;
        const fallbackName = route.split("/").filter(Boolean).pop()?.replace(/-/g, " ") || route;
        return {
          route,
          label: `${page?.name || fallbackName}${parent ? ` · ${parent.name}` : ""}`,
        };
      })
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [mediaList, pages, fieldFilter]);

  // Copy code helper
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Toggle Show / Hide
  const handleToggleHide = (item: VaultMediaItem) => {
    const updated: VaultMediaItem = { ...item, isHidden: !item.isHidden };
    saveVaultMedia(updated);
  };

  // Publish the removal before freeing the underlying upload.
  const handleDeleteMedia = async (item: VaultMediaItem) => {
    if (deletingMediaId) return;
    const sources = [item.imgSrc, item.thumbSrc, item.hqVideoSrc ?? ""];
    const managed = sources.filter((source) => source && managedMediaFromUrl(source));
    const note = managed.length
      ? "Its uploaded file will also be permanently deleted from storage if nothing else uses it."
      : "This file is built into a deployment or hosted elsewhere, so Vault cannot erase the original file.";
    if (!window.confirm(`Delete media ${item.dynamicCode} from the website? ${note}`)) return;
    setDeletingMediaId(item.id);
    try {
      const queued = queueMediaCleanup(sources);
      deleteVaultMedia(item.id);
      await waitForPublishedContentSave();
      for (const source of queued) await runMediaCleanup([source]);
    } catch (error) {
      alert(
        `Media removal is not fully finished: ${error instanceof Error ? error.message : String(error)}. The Vault will retry file cleanup on your next visit.`,
      );
    } finally {
      setDeletingMediaId(null);
    }
  };

  // Update media item with auto dynamic code recalculation & live sync flag
  const handleUpdateMedia = (item: VaultMediaItem, updates: Partial<VaultMediaItem>) => {
    const taxonomyChanged =
      updates.field !== undefined ||
      updates.category !== undefined ||
      updates.project !== undefined;

    const nextField = updates.field !== undefined ? updates.field : item.field;
    const isFlat = FLAT_FIELDS.has(nextField);
    const nextCategory = isFlat
      ? ""
      : updates.category !== undefined
        ? updates.category
        : item.category;
    const nextProject = updates.project !== undefined ? updates.project : item.project;

    const assignedRoute = buildAssignedRoute(nextField, nextCategory, nextProject);
    const dynamicCode = buildDynamicMediaCode(
      item.uniqueCode,
      nextField,
      nextCategory,
      nextProject,
    );

    const nextTitle = updates.title !== undefined ? updates.title : item.title;

    const pairValue = (keys: string[]) => {
      if (!updates.pairedBoxes) return undefined;
      const hit = updates.pairedBoxes.find((p) =>
        keys.includes((p.key || "").trim().toLowerCase()),
      );
      return hit ? hit.value : "";
    };

    const updated: VaultMediaItem = {
      ...item,
      ...updates,
      field: nextField,
      category: nextCategory,
      project: nextProject,
      assignedRoute,
      dynamicCode,
      title: nextTitle,
      titleModifiedByUser: updates.title !== undefined ? true : item.titleModifiedByUser,
      ...(updates.pairedBoxes
        ? {
            client: pairValue(["client"]),
            model: pairValue(["model", "models"]),
            makeupArtist: pairValue(["makeup artist", "mua"]),
            assistant: pairValue(["assistant"]),
            year: pairValue(["year", "date"]) || item.year,
          }
        : {}),
      taxonomyModifiedByUser: taxonomyChanged
        ? true
        : (updates.taxonomyModifiedByUser ?? item.taxonomyModifiedByUser),
    };

    saveVaultMedia(updated);
  };

  // Upload handler for Add Media
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingFile(true);
    setUploadProgress({ percent: 2, message: "Analyzing media file..." });
    try {
      const sized = await processMediaUpload(file, {
        vaultVideoPair: true,
        onProgress: (percent, message) => setUploadProgress({ percent, message }),
      });

      // Keep both encodes local until Save so replacing a selection cannot orphan files.
      if (sized.hqBlob) {
        URL.revokeObjectURL(sized.fullUrl);
        sized.fullUrl = "";
      } else if (sized.blob) {
        const cloudName = sized.rawExt ? `media${sized.rawExt.toLowerCase()}` : "media.mp4";
        setUploadProgress({ percent: 90, message: "Uploading video to cloud storage..." });
        const uploaded = await uploadToCloudStorage(sized.blob, cloudName, {
          contentType: sized.blob.type,
          onProgress: (pct: number) =>
            setUploadProgress({
              percent: Math.min(99, 90 + Math.round(pct * 0.09)),
              message: `Uploading to cloud storage... ${pct}%`,
            }),
        });
        if (sized.fullUrl.startsWith("blob:")) {
          try {
            URL.revokeObjectURL(sized.fullUrl);
          } catch {
            /* ignore */
          }
        }
        sized.fullUrl = uploaded.url;
        sized.blob = undefined;
      }

      if (newSizedMedia?.fullUrl?.startsWith("blob:")) {
        try {
          URL.revokeObjectURL(newSizedMedia.fullUrl);
        } catch {
          /* ignore */
        }
      }
      setNewSizedMedia(sized);
      setNewExternalUrl("");
    } catch (err) {
      alert(
        `Error processing media upload: ${(err instanceof Error && err.message) || "Unsupported file"}`,
      );
    } finally {
      setUploadingFile(false);
      setUploadProgress(null);
      e.target.value = "";
    }
  };

  // Save New Media
  const handleCreateMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadingFile || savingMedia) return;
    const externalUrl = newExternalUrl.trim();
    const usageUrl = mediaUsageUrl(newUsageUrl);
    if (newUsageUrl.trim() && !usageUrl) {
      alert("Enter a valid HTTP or HTTPS link for the brand’s use.");
      return;
    }
    if (!newSizedMedia && !externalUrl) {
      alert("Please upload a media file or enter a hosted HTTPS media URL.");
      return;
    }
    if (!newSizedMedia && externalUrl && !/^https?:\/\//i.test(externalUrl)) {
      alert("External media URL must start with https:// or http://");
      return;
    }

    const stagedVideoFiles: string[] = [];
    setSavingMedia(true);
    try {
      const usedCodes = getUsedMediaCodes();
      const uniqueCode = getAvailable4DigitCode(usedCodes);

      const field = newField || fieldPages[0]?.route.replace(/^\//, "") || "photography";
      const isFlat = FLAT_FIELDS.has(field);
      const category = isFlat ? "" : newCategory || "";
      const project = newProject || "";

      const assignedRoute = buildAssignedRoute(field, category, project);
      const dynamicCode = buildDynamicMediaCode(uniqueCode, field, category, project);

      if (newSizedMedia?.blob && !newSizedMedia.isVideo) {
        const duplicate = await findDuplicateImageInProject(
          newSizedMedia.blob,
          assignedRoute,
          getVaultMedia(),
        );
        if (duplicate) {
          alert(
            `This image is already in this project as ${duplicate.title || duplicate.dynamicCode}. Edit that card instead of uploading it again.`,
          );
          return;
        }
      }
      if (
        externalUrl &&
        getVaultMedia().some(
          (item) => item.assignedRoute === assignedRoute && item.imgSrc === externalUrl,
        )
      ) {
        alert("This media URL is already in this project. Edit the existing card instead.");
        return;
      }

      let hqVideoSrc: string | undefined;
      const uploadPair = async (sized: SizedMediaResult) => {
        if (!sized.blob || !sized.hqBlob || !sized.thumbUrl)
          throw new Error("Missing video version or thumbnail.");
        const upload = async (blob: Blob, name: string) => {
          const { url } = await uploadToCloudStorage(blob, name, {
            onProgress: (percent) =>
              setUploadProgress({ percent, message: "Uploading " + name + " " + percent + "%" }),
          });
          stagedVideoFiles.push(url);
          return url;
        };
        const web = await upload(sized.blob, "media.webm");
        hqVideoSrc = await upload(sized.hqBlob, "media-hq.mp4");
        return web;
      };
      let imgSrc = "";
      let thumbSrc = "";
      let isVideo = false;
      let videoDurationSeconds: number | undefined;
      let ext = ".JPG";

      if (newSizedMedia) {
        isVideo = newSizedMedia.isVideo;
        videoDurationSeconds = newSizedMedia.durationSec;
        const rawExt = newSizedMedia.rawExt || (isVideo ? ".mp4" : ".jpg");
        ext = rawExt.toUpperCase();
        if (newSizedMedia.isVideo) {
          imgSrc = await uploadPair(newSizedMedia);
          thumbSrc = newSizedMedia.thumbUrl;
        } else if (newSizedMedia.blob) {
          const uploaded = await uploadToCloudStorage(
            newSizedMedia.blob,
            `media${rawExt.toLowerCase()}`,
          );
          if (newSizedMedia.fullUrl.startsWith("blob:")) {
            try {
              URL.revokeObjectURL(newSizedMedia.fullUrl);
            } catch {
              /* ignore */
            }
          }
          imgSrc = uploaded.url;
          thumbSrc = newSizedMedia.thumbUrl || "";
        } else {
          imgSrc = newSizedMedia.fullUrl;
          thumbSrc = newSizedMedia.thumbUrl;
        }
      } else {
        const response = await fetch(externalUrl, {
          credentials: "omit",
          referrerPolicy: "no-referrer",
        }).catch(() => null);
        if (!response?.ok) {
          throw new Error(
            "The original host did not allow importing this file. Upload the file directly to Vault.",
          );
        }
        const blob = await response.blob();
        if (!/^(image|video)\//.test(blob.type))
          throw new Error("The URL must point directly to an image or video.");
        const originalName = new URL(externalUrl).pathname.split("/").pop() || "upload";
        const sized = await processMediaUpload(
          new File([blob], originalName, { type: blob.type }),
          {
            vaultVideoPair: true,
            onProgress: (percent, message) => setUploadProgress({ percent, message }),
          },
        );
        try {
          isVideo = sized.isVideo;
          videoDurationSeconds = sized.durationSec;
          ext = (sized.rawExt || extFromMediaSrc(externalUrl)).toUpperCase();
          imgSrc = sized.isVideo
            ? await uploadPair(sized)
            : sized.blob
              ? (await uploadToCloudStorage(sized.blob, `media${ext.toLowerCase()}`)).url
              : sized.fullUrl;
          thumbSrc = sized.thumbUrl;
        } finally {
          if (sized.fullUrl.startsWith("blob:")) URL.revokeObjectURL(sized.fullUrl);
        }
      }

      imgSrc = await publishInlineMedia(imgSrc, `media${ext.toLowerCase()}`);
      const thumbnailName =
        hqVideoSrc && thumbSrc.startsWith("data:image/webp") ? "thumbnail.webp" : "thumbnail.jpg";
      thumbSrc = await publishInlineMedia(thumbSrc, thumbnailName);
      const dynamicTitle = newTitle.trim() || `${dynamicCode}${ext}`;

      if (hqVideoSrc) stagedVideoFiles.push(thumbSrc);
      const newMedia: VaultMediaItem = {
        id: `custom-media-${uniqueCode}`,
        uniqueCode,
        dynamicCode,
        imgSrc,
        thumbSrc,
        field,
        category,
        project,
        assignedRoute,
        title: dynamicTitle,
        titleFa: newTitleFa.trim(),
        titleModifiedByUser: Boolean(newTitle.trim()),
        caption: newCaption.trim(),
        captionFa: newCaptionFa.trim(),
        usageUrl,
        year: new Date().getFullYear().toString(),
        isHidden: false,
        pairedBoxes: newPairs,
        isVideo,
        videoDurationSeconds,
        ...(hqVideoSrc && { hqVideoSrc }),
        taxonomyModifiedByUser: true,
        createdAt: new Date().toISOString(),
      };

      saveVaultMedia(newMedia);
      stagedVideoFiles.length = 0;
      setCurrentPage(1);
      setShowAddModal(false);
      // Reset form
      setNewSizedMedia(null);
      setNewExternalUrl("");
      setNewTitle("");
      setNewTitleFa("");
      setNewCaption("");
      setNewCaptionFa("");
      setNewUsageUrl("");
      setNewField("");
      setNewCategory("");
      setNewProject("");
      setNewPairs([]);
    } catch (err) {
      if (stagedVideoFiles.length) {
        const queued = queueMediaCleanup(stagedVideoFiles);
        await runMediaCleanup(queued).catch(() => {}); // Retried by Vault on next visit.
      }
      alert(`Error saving media: ${(err instanceof Error && err.message) || "Unexpected error"}`);
    } finally {
      setUploadProgress(null);
      setSavingMedia(false);
    }
  };

  // Filter & Search media
  const filteredMedia = useMemo(() => {
    return mediaList.filter((m) => {
      // Visibility filter
      if (visibilityFilter === "visible" && m.isHidden) return false;
      if (visibilityFilter === "hidden" && !m.isHidden) return false;

      // Field filter
      if (fieldFilter !== "all") {
        const normField = m.field.toLowerCase();
        if (normField !== fieldFilter.toLowerCase()) return false;
      }

      if (
        projectFilter !== "all" &&
        m.assignedRoute.toLowerCase().replace(/\/+$/, "") !== projectFilter
      ) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesCode =
          m.uniqueCode.includes(q) ||
          m.dynamicCode.toLowerCase().includes(q) ||
          (m.title && m.title.toLowerCase().includes(q)) ||
          (m.project && m.project.toLowerCase().includes(q)) ||
          (m.model && m.model.toLowerCase().includes(q)) ||
          (m.client && m.client.toLowerCase().includes(q));

        const matchesPairs = m.pairedBoxes?.some(
          (p) => p.key.toLowerCase().includes(q) || p.value.toLowerCase().includes(q),
        );

        return matchesCode || matchesPairs;
      }

      return true;
    });
  }, [mediaList, visibilityFilter, fieldFilter, projectFilter, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredMedia.length / ITEMS_PER_PAGE) || 1;
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);
  useEffect(() => setPageInput(String(currentPage)), [currentPage]);
  const goToPage = (page: number) => {
    const next = Math.min(totalPages, Math.max(1, page));
    setCurrentPage(next);
    setPageInput(String(next));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const submitPageInput = () => {
    const page = Number(pageInput);
    if (Number.isInteger(page) && page > 0) goToPage(page);
    else setPageInput(String(currentPage));
  };
  const paginatedMedia = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredMedia.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredMedia, currentPage]);

  const usedCodesCount = mediaList.length;
  const freeCodesCount = 9000 - usedCodesCount;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="vault-page-header">
        <div>
          <div className="mb-2 flex items-center gap-2 font-mono text-xs tracking-wide text-[#2CE3C0]">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>MEDIA ASSETS VAULT</span>
          </div>
          <h1 className="vault-page-title">Media Library ({mediaList.length})</h1>
          <p className="vault-page-description">
            All scanned website photos and videos. Each media card carries a static 4-digit unique
            code and a dynamic route-bound code (e.g.{" "}
            <span className="font-mono text-[#2CE3C0]">
              1221-GRAPHIC-DESIGN-VISUAL-IDENTITY-AHURA-CCTV
            </span>
            ). Sizing is automatically optimized upon upload.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="hidden lg:flex flex-col text-right font-mono text-[11px] text-neutral-400 border-r border-white/10 pr-4">
            <span className="text-white font-bold">{freeCodesCount}</span>
            <span className="text-[10px] text-neutral-500">Free 4-Digit Codes</span>
          </div>

          <button
            type="button"
            onClick={() => {
              if (fieldPages.length > 0) {
                setNewField(fieldPages[0].route.replace(/^\//, ""));
              }
              setShowAddModal(true);
            }}
            className="vault-primary-button"
          >
            <Plus className="w-4 h-4" />
            <span>Add Media</span>
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* Search */}
        <div className="vault-search-bar sm:col-span-3 lg:col-span-2 flex items-center gap-3 bg-[#121212] border border-white/10 rounded-xl px-4 py-2.5">
          <Search className="w-4 h-4 text-neutral-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Search media"
            placeholder="Search by code (e.g. 5826), title, project, model..."
            className="bg-transparent border-none text-xs text-white placeholder:text-neutral-500 focus:outline-none w-full font-mono"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="text-xs text-neutral-500 hover:text-white font-mono"
            >
              Clear
            </button>
          )}
        </div>

        {/* Field Filter */}
        <div>
          <select
            value={fieldFilter}
            onChange={(e) => {
              setFieldFilter(e.target.value);
              setProjectFilter("all");
              setCurrentPage(1);
            }}
            className="w-full bg-[#121212] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#2CE3C0] font-mono"
          >
            <option value="all">All Fields</option>
            {fieldPages.map((f) => (
              <option key={f.id} value={f.route.replace(/^\//, "")}>
                {f.name}
              </option>
            ))}
          </select>
        </div>

        {/* Project Page Filter */}
        <div>
          <select
            aria-label="Filter media by project page"
            value={projectFilter}
            onChange={(e) => {
              setProjectFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full min-w-0 bg-[#121212] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#2CE3C0] font-mono"
          >
            <option value="all">All Project Pages</option>
            {projectPageOptions.map((page) => (
              <option key={page.route} value={page.route}>
                {page.label}
              </option>
            ))}
          </select>
        </div>

        {/* Visibility Filter */}
        <div>
          <select
            value={visibilityFilter}
            onChange={(e) => {
              setVisibilityFilter(e.target.value as typeof visibilityFilter);
              setCurrentPage(1);
            }}
            className="w-full bg-[#121212] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#2CE3C0] font-mono"
          >
            <option value="all">All Visibility</option>
            <option value="visible">Visible Only</option>
            <option value="hidden">Hidden Only</option>
          </select>
        </div>
      </div>

      {/* Media Cards Grid */}
      {paginatedMedia.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-[#0F0F0F]">
          <ImageIcon className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
          <h3 className="text-sm font-medium text-white">No media items found</h3>
          <p className="text-xs text-neutral-500 mt-1">
            Try adjusting your search criteria or click &quot;Add Media&quot; above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {paginatedMedia.map((item) => (
            <MediaCard
              key={item.id}
              item={item}
              pages={pages}
              fieldPages={fieldPages}
              onToggleHide={handleToggleHide}
              onUpdateMedia={handleUpdateMedia}
              onDeleteMedia={handleDeleteMedia}
              onCopyCode={handleCopyCode}
              isCopied={copiedCode === item.dynamicCode}
            />
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-white/10 pt-6">
          <span className="text-xs font-mono text-neutral-400">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} -{" "}
            {Math.min(currentPage * ITEMS_PER_PAGE, filteredMedia.length)} of {filteredMedia.length}{" "}
            items
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage <= 1}
              onClick={() => goToPage(currentPage - 1)}
              className="vault-icon-button disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <label className="flex items-center gap-2 text-xs font-mono text-white">
              <span className="sr-only">Page number</span>
              <input
                type="text"
                inputMode="numeric"
                aria-label="Page number"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value.replace(/\D/g, ""))}
                onBlur={submitPageInput}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.nativeEvent.isComposing &&
                    e.nativeEvent.keyCode !== 229
                  ) {
                    e.preventDefault();
                    e.currentTarget.blur();
                  }
                }}
                className="w-12 rounded-lg border border-white/10 bg-[#121212] px-2 py-2 text-center text-xs text-white focus:outline-none focus:border-[#2CE3C0]"
              />
              <span>of {totalPages}</span>
            </label>
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage >= totalPages}
              onClick={() => goToPage(currentPage + 1)}
              className="vault-icon-button disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Add Media Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-[#141414] border border-white/15 rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white">Add New Media Asset</h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Upload image or video. Sizing is automatically optimized into high-res and fast
                  thumbnails.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-xs text-neutral-400 hover:text-white font-mono"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleCreateMedia} className="space-y-4">
              {/* Media File Upload Area */}
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Upload Media File (Image or Video) *
                </label>
                <div className="border border-dashed border-white/20 hover:border-[#2CE3C0] rounded-xl p-5 text-center transition-colors bg-black/40">
                  {uploadingFile || (savingMedia && uploadProgress) ? (
                    <div className="py-6 flex flex-col items-center gap-2.5 text-xs text-[#2CE3C0] font-mono">
                      <div className="w-6 h-6 border-2 border-[#2CE3C0] border-t-transparent animate-spin rounded-full" />
                      <span>
                        {uploadProgress?.message || "Optimizing media dimensions & studio size..."}
                      </span>
                      {uploadProgress && (
                        <div className="w-full max-w-xs bg-white/10 rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-[#2CE3C0] h-full transition-all duration-200"
                            style={{
                              width: `${Math.min(100, Math.max(4, uploadProgress.percent))}%`,
                            }}
                          />
                        </div>
                      )}
                    </div>
                  ) : newSizedMedia ? (
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-black shrink-0 relative">
                        {newSizedMedia.isVideo && !newSizedMedia.thumbUrl ? (
                          <div className="w-full h-full flex items-center justify-center bg-black">
                            <Film className="w-8 h-8 text-[#2CE3C0]" />
                          </div>
                        ) : (
                          <img
                            src={newSizedMedia.thumbUrl}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="space-y-1 font-mono text-[11px]">
                        <span className="text-[#2CE3C0] font-semibold block">
                          {newSizedMedia.hqBlob
                            ? "HQ " +
                              (newSizedMedia.hqBlob.size / 1e6).toFixed(2) +
                              " MB / WebM " +
                              ((newSizedMedia.blob?.size ?? 0) / 1e6).toFixed(2) +
                              " MB"
                            : newSizedMedia.compressedFromKb
                              ? `Compressed ${(newSizedMedia.compressedFromKb / 1024).toFixed(1)} MB -> ${(newSizedMedia.fullSizeKb / 1024).toFixed(1)} MB (Studio Spec)`
                              : "Ready to publish"}
                        </span>
                        <span className="text-neutral-400 block">
                          {newSizedMedia.hqBlob ? "WebM" : "Dimensions"}: {newSizedMedia.width}x
                          {newSizedMedia.height}px
                        </span>
                        <span className="text-neutral-400 block">
                          {!newSizedMedia.hqBlob && (
                            <>
                              Full: {(newSizedMedia.fullSizeKb / 1024).toFixed(1)} MB (
                              {newSizedMedia.fullSizeKb} KB) |{" "}
                            </>
                          )}
                          Thumb: {newSizedMedia.thumbSizeKb} KB
                        </span>

                        <label className="text-xs text-[#2CE3C0] underline cursor-pointer inline-block pt-1">
                          Replace file
                          <input
                            type="file"
                            accept="image/*,video/*"
                            onChange={handleFileSelect}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center gap-2 cursor-pointer py-4">
                      <Upload className="w-8 h-8 text-neutral-500" />
                      <span className="text-xs text-neutral-300 font-medium">
                        Click to select image or video (IndexedDB supports large videos)
                      </span>
                      <span className="text-[10px] text-neutral-500 font-mono">
                        JPEG, PNG, WebP or MP4/MOV/WebM · Automatic thumbnails and Arvan storage
                      </span>
                      <input
                        type="file"
                        accept="image/*,video/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Optional External URL (for globally hosted large videos / CDN assets) */}
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Or Hosted Video / Image URL (Optional — Live on All Devices)
                </label>
                <input
                  type="url"
                  disabled={uploadingFile || savingMedia}
                  value={newExternalUrl}
                  onChange={(e) => {
                    setNewExternalUrl(e.target.value);
                    if (e.target.value.trim()) setNewSizedMedia(null);
                  }}
                  placeholder="https://.../video.mp4 or https://.../image.jpg"
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#2CE3C0]"
                />
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Title / Name (Optional)
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Leave blank to use the dynamic code and file extension"
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#2CE3C0]"
                />
              </div>

              <div>
                <label
                  htmlFor="new-media-description"
                  className="block text-xs font-mono uppercase text-neutral-400 mb-1"
                >
                  Description (Optional)
                </label>
                <textarea
                  id="new-media-description"
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  rows={3}
                  placeholder="Description for this photo, graphic, or video"
                  className="w-full resize-y bg-black/60 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#2CE3C0]"
                />
              </div>

              <label className="block text-xs text-neutral-400">
                Brand usage link (optional)
                <input
                  type="url"
                  dir="ltr"
                  value={newUsageUrl}
                  onChange={(e) => setNewUsageUrl(e.target.value)}
                  placeholder="https://…"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-black/60 px-3.5 py-2.5 text-xs text-white"
                />
              </label>

              {/* Cascading Dropdowns: Field -> Category -> Project */}
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs text-neutral-400">
                  Persian title (RTL)
                  <input
                    type="text"
                    dir="rtl"
                    lang="fa"
                    value={newTitleFa}
                    onChange={(e) => setNewTitleFa(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-black/60 px-3.5 py-2.5 font-farsi text-xs text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  Persian description (RTL)
                  <textarea
                    dir="rtl"
                    lang="fa"
                    rows={3}
                    value={newCaptionFa}
                    onChange={(e) => setNewCaptionFa(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-black/60 px-3.5 py-2.5 font-farsi text-xs text-white"
                  />
                </label>
              </div>
              {(() => {
                const isNewFlatField = FLAT_FIELDS.has(newField.toLowerCase());
                const newCategoryOptions = isNewFlatField
                  ? []
                  : pages.filter(
                      (p) =>
                        (p.parentRoute || "").toLowerCase().trim().replace(/\/+$/, "") ===
                        `/${newField}`.toLowerCase().replace(/\/+$/, ""),
                    );
                const newProjectOptions = isNewFlatField
                  ? pages.filter(
                      (p) =>
                        (p.parentRoute || "").toLowerCase().trim().replace(/\/+$/, "") ===
                        `/${newField}`.toLowerCase().replace(/\/+$/, ""),
                    )
                  : newCategory
                    ? pages.filter(
                        (p) =>
                          (p.parentRoute || "").toLowerCase().trim().replace(/\/+$/, "") ===
                          `/${newField}/${newCategory}`.toLowerCase().replace(/\/+$/, ""),
                      )
                    : [];

                return (
                  <div className="space-y-3 p-3.5 rounded-xl bg-black/40 border border-white/10">
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-300">
                      Project Assignment (Cascading Dropdowns)
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Box 1: Field */}
                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 mb-1">
                          1. Field
                        </label>
                        <select
                          value={newField}
                          onChange={(e) => {
                            setNewField(e.target.value);
                            setNewCategory("");
                            setNewProject("");
                          }}
                          className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#2CE3C0]"
                        >
                          <option value="">Select Field...</option>
                          {fieldPages.map((f) => (
                            <option key={f.id} value={f.route.replace(/^\//, "")}>
                              {f.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Box 2: Category (children of Field; disabled for flat disciplines) */}
                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 mb-1">
                          2. Category
                        </label>
                        <select
                          value={isNewFlatField ? "" : newCategory}
                          onChange={(e) => {
                            setNewCategory(e.target.value);
                            setNewProject("");
                          }}
                          disabled={!newField || isNewFlatField}
                          className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#2CE3C0] disabled:opacity-30"
                        >
                          <option value="">
                            {isNewFlatField ? "Flat Discipline (Direct)" : "Select Category..."}
                          </option>
                          {newCategoryOptions.map((c) => (
                            <option key={c.id} value={c.route.split("/").pop()}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Box 3: Project (children of Category or flat Field) */}
                      <div>
                        <label className="block text-[10px] font-mono text-neutral-400 mb-1">
                          3. Project
                        </label>
                        <select
                          value={newProject}
                          onChange={(e) => setNewProject(e.target.value)}
                          disabled={!newField || (!isNewFlatField && !newCategory)}
                          className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#2CE3C0] disabled:opacity-30"
                        >
                          <option value="">
                            {newCategory === "posters"
                              ? "Posters Gallery (Top)"
                              : "Select Project..."}
                          </option>
                          {newProjectOptions.map((proj) => (
                            <option key={proj.id} value={proj.route.split("/").pop()}>
                              {proj.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Paired Boxes */}
              <PairedBoxesEditor
                pairs={newPairs}
                onChange={(p) => setNewPairs(p)}
                title="Additional Paired Boxes"
                description="Metadata pairs for this media (Model, Year, Client). Click button to turn into JSON."
              />

              <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-white/10 text-xs text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={
                    uploadingFile || savingMedia || (!newSizedMedia && !newExternalUrl.trim())
                  }
                  className="px-5 py-2.5 rounded-xl bg-[#2CE3C0] text-black font-semibold text-xs hover:bg-[#2CE3C0]/90 disabled:opacity-40 shadow-[0_0_15px_rgba(44,227,192,0.3)] cursor-pointer"
                >
                  {uploadingFile ? "Processing..." : savingMedia ? "Saving..." : "Save Media"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// Individual Media Card Component
// -------------------------------------------------------------

interface MediaCardProps {
  item: VaultMediaItem;
  pages: VaultPageItem[];
  fieldPages: VaultPageItem[];
  onToggleHide: (item: VaultMediaItem) => void;
  onUpdateMedia: (item: VaultMediaItem, updates: Partial<VaultMediaItem>) => void;
  onDeleteMedia: (item: VaultMediaItem) => void;
  onCopyCode: (code: string) => void;
  isCopied: boolean;
}

function MediaCard({
  item,
  pages,
  fieldPages,
  onToggleHide,
  onUpdateMedia,
  onDeleteMedia,
  onCopyCode,
  isCopied,
}: MediaCardProps) {
  const [titleDraft, setTitleDraft] = useState(item.title);
  const [titleFaDraft, setTitleFaDraft] = useState(item.titleFa || "");
  const [titleState, setTitleState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const lastTitle = useRef(item.title);
  useEffect(() => {
    setTitleDraft((current) => (current === lastTitle.current ? item.title : current));
    lastTitle.current = item.title;
  }, [item.title]);
  useEffect(() => setTitleFaDraft(item.titleFa || ""), [item.titleFa]);
  const titleChanged = titleDraft !== item.title || titleFaDraft !== (item.titleFa || "");
  const saveTitle = async () => {
    if ((!titleChanged && titleState !== "error") || titleState === "saving") return;
    setTitleState("saving");
    try {
      if (titleChanged) onUpdateMedia(item, { title: titleDraft, titleFa: titleFaDraft });
      else await retryContentSave();
      await waitForPublishedContentSave();
      setTitleState("saved");
    } catch {
      setTitleState("error");
    }
  };
  const [descriptionDraft, setDescriptionDraft] = useState(item.caption || "");
  const [descriptionFaDraft, setDescriptionFaDraft] = useState(item.captionFa || "");
  const [videoDateDraft, setVideoDateDraft] = useState(item.videoUploadDate?.slice(0, 10) || "");
  const [usageUrlDraft, setUsageUrlDraft] = useState(item.usageUrl || "");
  const [descriptionState, setDescriptionState] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );
  const lastCaption = useRef(item.caption || "");
  useEffect(() => {
    const next = item.caption || "";
    setDescriptionDraft((current) => (current === lastCaption.current ? next : current));
    lastCaption.current = next;
  }, [item.caption]);
  useEffect(() => setDescriptionFaDraft(item.captionFa || ""), [item.captionFa]);
  useEffect(
    () => setVideoDateDraft(item.videoUploadDate?.slice(0, 10) || ""),
    [item.videoUploadDate],
  );
  useEffect(() => setUsageUrlDraft(item.usageUrl || ""), [item.usageUrl]);
  const usageUrl = mediaUsageUrl(usageUrlDraft);
  const invalidUsageUrl = Boolean(usageUrlDraft.trim() && !usageUrl);
  const usageUrlChanged = usageUrlDraft.trim() !== (item.usageUrl || "");
  const descriptionChanged =
    descriptionDraft !== (item.caption || "") ||
    descriptionFaDraft !== (item.captionFa || "") ||
    usageUrlChanged ||
    (item.isVideo && videoDateDraft !== (item.videoUploadDate?.slice(0, 10) || ""));
  const saveDescription = async () => {
    if (
      invalidUsageUrl ||
      (!descriptionChanged && descriptionState !== "error") ||
      descriptionState === "saving"
    )
      return;
    setDescriptionState("saving");
    try {
      if (descriptionChanged)
        onUpdateMedia(item, {
          caption: descriptionDraft,
          captionFa: descriptionFaDraft,
          ...(usageUrlChanged ? { usageUrl } : {}),
          ...(item.isVideo && videoDateDraft !== (item.videoUploadDate?.slice(0, 10) || "")
            ? { videoUploadDate: videoDateDraft || undefined }
            : {}),
        });
      else await retryContentSave();
      await waitForPublishedContentSave();
      setDescriptionState("saved");
    } catch {
      setDescriptionState("error");
    }
  };
  const [altDraft, setAltDraft] = useState(item.altEn || "");
  const [altFaDraft, setAltFaDraft] = useState(item.altFa || "");
  const [altState, setAltState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  useEffect(() => {
    setAltDraft(item.altEn || "");
    setAltFaDraft(item.altFa || "");
  }, [item.altEn, item.altFa]);
  const altChanged = altDraft !== (item.altEn || "") || altFaDraft !== (item.altFa || "");
  const saveAlt = async () => {
    if ((!altChanged && altState !== "error") || altState === "saving") return;
    setAltState("saving");
    try {
      if (altChanged) onUpdateMedia(item, { altEn: altDraft, altFa: altFaDraft });
      else await retryContentSave();
      await waitForPublishedContentSave();
      setAltState("saved");
    } catch {
      setAltState("error");
    }
  };
  const isFlatField = FLAT_FIELDS.has((item.field || "").toLowerCase());

  // Cascading options derived from Pages:
  // Categories under selected field (empty for flat fields like video/product-design)
  const categoryOptions = useMemo(() => {
    if (!item.field || isFlatField) return [];
    const targetParent = `/${item.field}`.toLowerCase().replace(/\/+$/, "");
    return pages.filter(
      (p) => (p.parentRoute || "").toLowerCase().trim().replace(/\/+$/, "") === targetParent,
    );
  }, [pages, item.field, isFlatField]);

  // Projects under selected category (or directly under flat field)
  const projectOptions = useMemo(() => {
    if (!item.field) return [];
    if (isFlatField) {
      const targetParent = `/${item.field}`.toLowerCase().replace(/\/+$/, "");
      return pages.filter(
        (p) => (p.parentRoute || "").toLowerCase().trim().replace(/\/+$/, "") === targetParent,
      );
    }
    if (!item.category) return [];
    const targetParent = `/${item.field}/${item.category}`.toLowerCase().replace(/\/+$/, "");
    return pages.filter(
      (p) => (p.parentRoute || "").toLowerCase().trim().replace(/\/+$/, "") === targetParent,
    );
  }, [pages, item.field, item.category, isFlatField]);

  const resolvedFullVideoSrc = useResolvedMediaSrc(item.imgSrc);
  const resolvedSrc = useResolvedMediaSrc(item.thumbSrc || item.imgSrc);
  const isVideoMedia = item.isVideo || item.field === "video";
  const liveDetailHref = isVideoMedia ? videoWatchMedia(item)?.path : buildMediaLiveDetailUrl(item);

  return (
    <div
      className={`rounded-xl border transition-colors bg-[#121212] overflow-hidden flex flex-col justify-between ${
        item.isHidden ? "border-amber-500/30 opacity-80" : "border-white/10 hover:border-white/20"
      }`}
    >
      <div>
        {/* Card Header Strip: Unique Code, Dynamic Code, Copy, Show/Hide */}
        <div className="vault-record-header bg-[#181818] border-b border-white/5">
          {/* Static Unique Code (4-digit number) */}
          <span className="font-mono text-xs font-bold text-black bg-[#2CE3C0] px-2 py-0.5 rounded shadow-[0_0_8px_rgba(44,227,192,0.3)]">
            #{item.uniqueCode}
          </span>

          <div className="flex items-center gap-2">
            {/* Show / Hide Toggle Button */}
            <button
              type="button"
              onClick={() => onToggleHide(item)}
              className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-3 text-xs font-mono font-medium transition-colors cursor-pointer ${
                item.isHidden
                  ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                  : "bg-[#2CE3C0]/15 border-[#2CE3C0]/40 text-[#2CE3C0]"
              }`}
              title={item.isHidden ? "Hidden from dedicated route & parent gallery" : "Visible"}
            >
              {item.isHidden ? (
                <>
                  <EyeOff className="w-3 h-3 text-amber-300" />
                  <span>Hidden</span>
                </>
              ) : (
                <>
                  <Eye className="w-3 h-3 text-[#2CE3C0]" />
                  <span>Visible</span>
                </>
              )}
            </button>

            {/* Delete Button (works for both custom & built-in media; removes from Vault & website) */}
            <VaultDeleteButton
              label={"Delete media: " + item.uniqueCode}
              onClick={() => onDeleteMedia(item)}
              title="Delete media permanently from Vault & website"
            />
          </div>
        </div>

        {/* Dynamic Code Strip with Copy */}
        <div className="px-4 py-2 bg-black/40 border-b border-white/5 flex items-center justify-between gap-2">
          <span
            className="font-mono text-[11px] text-[#2CE3C0] truncate select-all"
            title={item.dynamicCode}
          >
            {item.dynamicCode}
          </span>
          <button
            type="button"
            onClick={() => onCopyCode(item.dynamicCode)}
            className="vault-icon-button"
            title="Copy dynamic code"
          >
            {isCopied ? (
              <Check className="w-3.5 h-3.5 text-[#2CE3C0]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Media Preview Box */}
        <div className="relative aspect-[16/10] bg-black overflow-hidden flex items-center justify-center">
          {item.isVideo ? (
            <video
              src={resolvedFullVideoSrc || undefined}
              poster={resolveVideoPoster(item.thumbSrc)}
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
              onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
              onMouseLeave={(e) => {
                e.currentTarget.pause();
                e.currentTarget.currentTime = 0;
              }}
            />
          ) : (
            <img
              src={resolvedSrc || undefined}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          )}

          {item.isVideo && (
            <div className="pointer-events-none absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-[#2CE3C0]">
              <Play className="w-3.5 h-3.5 fill-[#2CE3C0]" />
            </div>
          )}

          {/* Dedicated Media Route View link */}
          {liveDetailHref && (
            <a
              href={liveDetailHref}
              target="_blank"
              rel="noreferrer"
              aria-label={isVideoMedia ? "Open dedicated video page" : "Open dedicated image page"}
              title={isVideoMedia ? "Open dedicated video page" : "Open dedicated image page"}
              className={`absolute bottom-2 right-2 border border-white/10 bg-black/70 text-neutral-300 backdrop-blur-sm transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-secondary ${isVideoMedia ? "grid size-10 place-items-center rounded-full" : "flex items-center gap-1 rounded px-2 py-1 text-[10px] font-mono"}`}
            >
              {!isVideoMedia && <span>Live Detail</span>}
              <ExternalLink className={isVideoMedia ? "size-4" : "size-2.5"} aria-hidden />
            </a>
          )}
        </div>

        {/* Card Body: 3 Cascading Dropdown Boxes */}
        <div className="p-4 space-y-4">
          <div className="space-y-1">
            <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
              English title / name
            </label>
            <input
              type="text"
              dir="ltr"
              value={titleDraft}
              onChange={(e) => {
                setTitleDraft(e.target.value);
                setTitleState("idle");
              }}
              className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#2CE3C0]"
            />
            <label className="block text-[10px] text-neutral-500">
              Persian title / name
              <input
                type="text"
                dir="rtl"
                lang="fa"
                value={titleFaDraft}
                onChange={(e) => {
                  setTitleFaDraft(e.target.value);
                  setTitleState("idle");
                }}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/60 px-2.5 py-1.5 font-farsi text-xs text-white"
              />
            </label>
            {!titleFaDraft.trim() && (
              <p className="text-[10px] text-amber-300">
                Persian title missing; English will be shown.
              </p>
            )}
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[10px] text-neutral-500" role="status">
                {titleState === "saving"
                  ? "Saving to server..."
                  : titleState === "error"
                    ? "Not saved. Retry below."
                    : titleChanged
                      ? "Unsaved title"
                      : titleState === "saved"
                        ? "Saved to server"
                        : ""}
              </span>
              <button
                type="button"
                onClick={() => void saveTitle()}
                disabled={(!titleChanged && titleState !== "error") || titleState === "saving"}
                className="rounded-lg border border-[#2CE3C0]/40 px-2.5 py-1.5 text-[10px] font-mono text-[#2CE3C0] hover:bg-[#2CE3C0]/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Save titles
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor={`media-description-${item.id}`}
              className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500"
            >
              English description
            </label>
            <textarea
              id={`media-description-${item.id}`}
              dir="ltr"
              value={descriptionDraft}
              onChange={(e) => {
                setDescriptionDraft(e.target.value);
                setDescriptionState("idle");
              }}
              rows={3}
              placeholder="Description for this photo, graphic, or video"
              className="w-full resize-y bg-black/60 border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#2CE3C0]"
            />
            <label className="block text-[10px] text-neutral-500">
              Persian description
              <textarea
                dir="rtl"
                lang="fa"
                rows={3}
                value={descriptionFaDraft}
                onChange={(e) => {
                  setDescriptionFaDraft(e.target.value);
                  setDescriptionState("idle");
                }}
                className="mt-1 w-full resize-y rounded-lg border border-white/10 bg-black/60 px-2.5 py-2 font-farsi text-xs text-white"
              />
            </label>
            {!descriptionFaDraft.trim() && (
              <p className="text-[10px] text-amber-300">
                Persian description missing; English will be shown.
              </p>
            )}
            <label className="block text-[10px] text-neutral-500">
              Brand usage link (optional)
              <input
                type="url"
                dir="ltr"
                value={usageUrlDraft}
                onChange={(e) => {
                  setUsageUrlDraft(e.target.value);
                  setDescriptionState("idle");
                }}
                placeholder="https://…"
                aria-invalid={invalidUsageUrl || undefined}
                aria-describedby={invalidUsageUrl ? `media-usage-error-${item.id}` : undefined}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/60 px-2.5 py-2 text-xs text-white"
              />
            </label>
            {invalidUsageUrl && (
              <p id={`media-usage-error-${item.id}`} className="text-[10px] text-amber-300">
                Enter a valid link starting with https:// or http://.
              </p>
            )}
            {item.isVideo && (
              <label className="block text-[10px] text-neutral-500">
                Video first published
                <input
                  type="date"
                  value={videoDateDraft}
                  onChange={(e) => {
                    setVideoDateDraft(e.target.value);
                    setDescriptionState("idle");
                  }}
                  className="mt-1 block rounded-lg border border-white/10 bg-black/60 px-2.5 py-2 text-xs text-white"
                />
              </label>
            )}
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[10px] text-neutral-500" role="status">
                {descriptionState === "saving"
                  ? "Saving to server..."
                  : descriptionState === "error"
                    ? "Not saved. Retry below."
                    : descriptionChanged
                      ? "Unsaved details"
                      : descriptionState === "saved"
                        ? "Saved to server"
                        : ""}
              </span>
              <button
                type="button"
                onClick={() => void saveDescription()}
                disabled={
                  invalidUsageUrl ||
                  (!descriptionChanged && descriptionState !== "error") ||
                  descriptionState === "saving"
                }
                className="rounded-lg border border-[#2CE3C0]/40 px-2.5 py-1.5 text-[10px] font-mono text-[#2CE3C0] hover:bg-[#2CE3C0]/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Save details
              </button>
            </div>
          </div>

          {/* 3 Cascading Project Assigning Dropdowns */}
          <div className="space-y-2 rounded-lg border border-white/10 p-3">
            <span className="text-[10px] font-mono uppercase text-neutral-400">
              Image alternative text
            </span>
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="text-[10px] text-neutral-400">
                English
                <input
                  dir="ltr"
                  value={altDraft}
                  onChange={(e) => {
                    setAltDraft(e.target.value);
                    setAltState("idle");
                  }}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/60 p-2 text-xs text-white"
                />
              </label>
              <label className="text-[10px] text-neutral-400">
                Persian
                <input
                  dir="rtl"
                  lang="fa"
                  value={altFaDraft}
                  onChange={(e) => {
                    setAltFaDraft(e.target.value);
                    setAltState("idle");
                  }}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/60 p-2 font-farsi text-xs text-white"
                />
              </label>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span role="status" className="text-[10px] text-neutral-500">
                {altState === "saving"
                  ? "Saving…"
                  : altState === "error"
                    ? "Not saved. Retry."
                    : altChanged
                      ? "Unsaved alternative text"
                      : altState === "saved"
                        ? "Saved to server"
                        : ""}
              </span>
              <button
                type="button"
                onClick={() => void saveAlt()}
                disabled={(!altChanged && altState !== "error") || altState === "saving"}
                className="rounded-lg border border-[#2CE3C0]/40 px-2.5 py-1 text-[10px] text-[#2CE3C0] disabled:opacity-40"
              >
                Save alt text
              </button>
            </div>
          </div>

          <div className="space-y-2 p-3 rounded-xl bg-black/50 border border-white/10">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
              Project Assignment Dropdowns
            </span>

            <div className="grid gap-3 sm:grid-cols-3">
              {/* Dropdown 1: Field */}
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1">Field</label>
                <select
                  value={item.field}
                  onChange={(e) => {
                    const nextField = e.target.value;
                    onUpdateMedia(item, {
                      field: nextField,
                      category: "",
                      project: "",
                    });
                  }}
                  className="w-full bg-black/80 border border-white/10 rounded px-2 py-1.5 text-[11px] text-white focus:outline-none focus:border-[#2CE3C0] font-mono"
                >
                  {fieldPages.map((f) => (
                    <option key={f.id} value={f.route.replace(/^\//, "")}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dropdown 2: Category (swaps based on Field; disabled for flat fields) */}
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1">Category</label>
                <select
                  value={isFlatField ? "" : item.category}
                  disabled={isFlatField}
                  onChange={(e) => {
                    const nextCat = e.target.value;
                    onUpdateMedia(item, {
                      category: nextCat,
                      project: "",
                    });
                  }}
                  className="w-full bg-black/80 border border-white/10 rounded px-2 py-1.5 text-[11px] text-white focus:outline-none focus:border-[#2CE3C0] font-mono disabled:opacity-35"
                >
                  <option value="">{isFlatField ? "Flat (Direct)" : "None / Top"}</option>
                  {categoryOptions.map((c) => (
                    <option key={c.id} value={c.route.split("/").pop()}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dropdown 3: Project (swaps based on Category or flat Field) */}
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1">Project</label>
                <select
                  value={item.project}
                  onChange={(e) => {
                    onUpdateMedia(item, { project: e.target.value });
                  }}
                  className="w-full bg-black/80 border border-white/10 rounded px-2 py-1.5 text-[11px] text-white focus:outline-none focus:border-[#2CE3C0] font-mono"
                >
                  <option value="">
                    {item.category === "posters" ? "Posters Gallery (Top)" : "None / General"}
                  </option>
                  {projectOptions.map((proj) => (
                    <option key={proj.id} value={proj.route.split("/").pop()}>
                      {proj.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-1 text-[10px] font-mono text-neutral-500 truncate">
              Route: <span className="text-neutral-400">{item.assignedRoute}</span>
            </div>
          </div>

          {/* Paired Boxes with JSON Switch */}
          <PairedBoxesEditor
            pairs={item.pairedBoxes || []}
            onChange={(pairs) => onUpdateMedia(item, { pairedBoxes: pairs })}
            title="Metadata Paired Boxes"
            description="e.g. Model : Sara | Year : 2024"
          />
        </div>
      </div>
    </div>
  );
}
