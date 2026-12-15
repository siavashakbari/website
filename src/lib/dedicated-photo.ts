import type { PhotoInventoryItem } from "@/data/photo-inventory";
import { projects } from "@/data/projects";
import { resolveInventoryImage } from "@/lib/inventory-assets";
import { currentLocale, localizedText } from "@/lib/locale";
import { extFromMediaSrc } from "@/lib/managed-media";
import { isContentReady } from "@/lib/published-store";
import { pageHead } from "@/lib/seo";
import {
  getMergedPhotoInventory,
  getPhotoItemBySlugOrCode,
  getPhotosByProject,
  getStudioProjects,
} from "@/lib/studio-store";
import {
  buildPhotoUrl,
  normalizeDisciplineSlug,
  normalizeProjectSlug,
  normalizeSpecialtySlug,
} from "@/lib/taxonomy";
import {
  buildMediaLiveDetailUrl,
  FLAT_FIELDS,
  getDeletedVaultMediaKeys,
  getGalleryMediaForRoute,
  getMediaByCode,
  getPageByRoute,
  isRouteOrAncestorHidden,
  type VaultMediaItem,
} from "@/lib/vault-store";
import { notFound, redirect, rootRouteId } from "@tanstack/react-router";

export interface SiblingNavTarget {
  code: string;
  url: string;
}

export interface DedicatedPhotoLoaderData {
  pendingClientLookup?: boolean;
  rawPhotoId: string;
  currentRawPath: string;
  disciplineSlug: string;
  specialtySlug: string;
  projectSlug: string;
  galleryRoute: string;
  photo: PhotoInventoryItem | null;
  projectDescription: string;
  resolvedImage: string;
  prevTarget: SiblingNavTarget | null;
  nextTarget: SiblingNavTarget | null;
  currentIndex: number;
  totalPhotos: number;
  isHidden: boolean;
  vaultMedia?: VaultMediaItem;
}

export function looksLikeMediaCode(raw?: string): boolean {
  const s = (raw || "").trim();
  if (!s) return false;
  return (
    /^\d{4}$/.test(s) ||
    /^\d{4}-[A-Z0-9-]+$/i.test(s) ||
    /^(?:PHOT|DSGN|VIDO|PROD)-[A-Z0-9]{4}-[A-Z0-9]{4}-\d{4}$/i.test(s) ||
    /^SA-[A-Z0-9-]+$/i.test(s) ||
    /^(?:custom-)?media-\d{4}$/i.test(s)
  );
}

export function redirectToCanonicalPath(targetPath: string, replace = true): never {
  const clean = targetPath.split(/[?#]/)[0].replace(/\/+$/, "");
  const segs = clean.split("/").filter(Boolean);
  if (segs.length === 0) {
    throw redirect({ to: "/", replace });
  }
  if (segs.length === 1) {
    throw redirect({
      to: "/$discipline",
      params: { discipline: segs[0] },
      replace,
    });
  }
  if (segs.length === 2) {
    throw redirect({
      to: "/$discipline/$specialty",
      params: { discipline: segs[0], specialty: segs[1] },
      replace,
    });
  }
  if (segs.length === 3) {
    throw redirect({
      to: "/$discipline/$specialty/$project",
      params: { discipline: segs[0], specialty: segs[1], project: segs[2] },
      replace,
    });
  }
  throw redirect({
    to: "/$discipline/$specialty/$project/$photoId",
    params: {
      discipline: segs[0],
      specialty: segs[1],
      project: segs[2],
      photoId: segs.slice(3).join("/"),
    },
    replace,
  });
}

export function isVideoAsset(src?: string): boolean {
  return Boolean(src && (/\.(mp4|webm|mov)(\?|#|$)/i.test(src) || src.startsWith("data:video/")));
}

export function formatSlugLabel(slug?: string): string {
  return (slug || "")
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function synthesizePhotoFromVault(vaultMedia: VaultMediaItem): PhotoInventoryItem {
  const all = getMergedPhotoInventory();
  const vmSrc = (vaultMedia.imgSrc || "").toLowerCase();
  const vmFilename = vmSrc.split("/").pop() || "";
  const matched = all.find((p) => {
    if (p.uniqueCode && vaultMedia.uniqueCode && p.uniqueCode === vaultMedia.uniqueCode)
      return true;
    const pSrc = (p.imgSrc || "").toLowerCase();
    return (
      pSrc === vmSrc ||
      (vmFilename && pSrc.endsWith(vmFilename)) ||
      (vmSrc && vmSrc.endsWith(pSrc.split("/").pop() || "__none__"))
    );
  });

  const liveDiscSlug = vaultMedia.field || "photography";
  const liveSpecSlug = vaultMedia.category || "";
  const liveProjSlug = vaultMedia.project || "";
  const discPage = getPageByRoute(`/${liveDiscSlug}`);
  const specPage = liveSpecSlug ? getPageByRoute(`/${liveDiscSlug}/${liveSpecSlug}`) : undefined;
  const projPage = getPageByRoute(vaultMedia.assignedRoute);

  if (matched) {
    const sameProject =
      normalizeProjectSlug(matched.projectSlug || matched.project || "") ===
      normalizeProjectSlug(liveProjSlug);
    const projectLabel =
      projPage?.name ||
      (sameProject ? matched.project : formatSlugLabel(liveProjSlug)) ||
      formatSlugLabel(liveSpecSlug || liveDiscSlug);
    return {
      ...matched,
      code: vaultMedia.dynamicCode,
      standardCode: vaultMedia.dynamicCode,
      uniqueCode: vaultMedia.uniqueCode,
      discipline: discPage?.name || formatSlugLabel(liveDiscSlug),
      disciplineSlug: liveDiscSlug,
      subdiscipline:
        specPage?.name ||
        (sameProject ? matched.subdiscipline : formatSlugLabel(liveSpecSlug || liveDiscSlug)),
      specialtySlug: liveSpecSlug,
      project: projectLabel,
      projectSlug: liveProjSlug,
      displayName: vaultMedia.title,
      title: vaultMedia.title,
    };
  }

  return {
    code: vaultMedia.dynamicCode,
    standardCode: vaultMedia.dynamicCode,
    uniqueCode: vaultMedia.uniqueCode,
    project:
      projPage?.name ||
      formatSlugLabel(liveProjSlug) ||
      (liveSpecSlug === "posters" ? "Posters" : formatSlugLabel(liveDiscSlug)),
    discipline: discPage?.name || formatSlugLabel(liveDiscSlug),
    disciplineSlug: liveDiscSlug,
    subdiscipline: specPage?.name || formatSlugLabel(liveSpecSlug || liveDiscSlug),
    specialtySlug: liveSpecSlug,
    projectSlug: liveProjSlug,
    imgSrc: vaultMedia.imgSrc,
    client: vaultMedia.client || "",
    model: vaultMedia.model || "",
    makeupArtist: vaultMedia.makeupArtist || "",
    assistant: vaultMedia.assistant || "",
    date: vaultMedia.year,
    caption: vaultMedia.caption,
    displayName: vaultMedia.title,
    title: vaultMedia.title,
    keywords: `${projPage?.name || liveProjSlug || liveSpecSlug}, ${discPage?.name || liveDiscSlug}`,
  };
}

export function resolveDedicatedPhotoLoader(opts: {
  rawDiscipline: string;
  rawSpecialty: string;
  rawProject: string;
  rawPhotoId: string;
  currentRawPath: string;
  allowMissingReturnNull?: boolean;
}): DedicatedPhotoLoaderData | null {
  const disciplineSlug = normalizeDisciplineSlug(opts.rawDiscipline);
  const specialtySlug = FLAT_FIELDS.has(disciplineSlug)
    ? ""
    : normalizeSpecialtySlug(opts.rawSpecialty);
  const projectSlug = FLAT_FIELDS.has(disciplineSlug)
    ? normalizeProjectSlug(opts.rawSpecialty || opts.rawProject)
    : normalizeProjectSlug(opts.rawProject);
  const rawPhotoId = opts.rawPhotoId.trim();

  let vaultMedia = getMediaByCode(rawPhotoId);
  let photo = getPhotoItemBySlugOrCode(
    rawPhotoId,
    disciplineSlug,
    specialtySlug || undefined,
    projectSlug || undefined,
  );

  // Explicit legacy frame pattern fallback only (e.g., frame-01, frame-1-thumb)
  if (!photo && !vaultMedia && projectSlug) {
    const frameMatch = rawPhotoId.match(/^frame-?(\d+)(?:-thumb)?$/i);
    if (frameMatch) {
      const projPhotos = getPhotosByProject(projectSlug);
      const num = parseInt(frameMatch[1], 10);
      if (num >= 1 && num <= projPhotos.length) {
        photo = projPhotos[num - 1];
      }
    }
  }

  if (!photo && vaultMedia) {
    photo = synthesizePhotoFromVault(vaultMedia);
  }

  if (!vaultMedia && photo) {
    vaultMedia =
      getMediaByCode(photo.uniqueCode || photo.code) ||
      (photo.standardCode ? getMediaByCode(photo.standardCode) : undefined);
  }

  // Re-imported photos have new Vault identities. Resolve verified replacements
  // before emitting any legacy photo HTML, keeping unpublished originals retired.
  if (!vaultMedia && photo?.uniqueCode && isContentReady()) {
    const deleted = getDeletedVaultMediaKeys();
    const code = photo.uniqueCode;
    if (deleted.has(code) || deleted.has("media-" + code)) {
      const replacements: Record<string, string> = {
        "1317": "custom-media-8320",
        "1318": "custom-media-8321",
        "1319": "custom-media-8322",
      };
      const id = replacements[code];
      const target = id ? getMediaByCode(id) : undefined;
      if (!target || target.isHidden || isRouteOrAncestorHidden(target.assignedRoute)) {
        throw notFound({ routeId: rootRouteId });
      }
      redirectToCanonicalPath(buildMediaLiveDetailUrl(target), true);
    }
  }

  // On SSR only: if requested with a valid full dynamic code (e.g. from a renamed/moved Vault route
  // stored in browser localStorage), defer to client lookup instead of redirecting back to old static path.
  const isFullDynamicUrlCode = /^\d{4}-[A-Z0-9-]+$/i.test(rawPhotoId);
  if (
    typeof window === "undefined" &&
    !isContentReady() &&
    isFullDynamicUrlCode &&
    opts.currentRawPath.replace(/\/+$/, "").toLowerCase().endsWith(`/${rawPhotoId.toLowerCase()}`)
  ) {
    const staticCanon = vaultMedia ? buildMediaLiveDetailUrl(vaultMedia) : "";
    if (staticCanon && opts.currentRawPath.replace(/\/+$/, "") !== staticCanon) {
      return {
        pendingClientLookup: true,
        rawPhotoId,
        currentRawPath: opts.currentRawPath,
        disciplineSlug,
        specialtySlug,
        projectSlug,
        galleryRoute: FLAT_FIELDS.has(disciplineSlug)
          ? `/${disciplineSlug}/${projectSlug}`
          : projectSlug
            ? `/${disciplineSlug}/${specialtySlug}/${projectSlug}`
            : `/${disciplineSlug}/${specialtySlug}`,
        photo: null,
        projectDescription: "",
        resolvedImage: "",
        prevTarget: null,
        nextTarget: null,
        currentIndex: 1,
        totalPhotos: 1,
        isHidden: false,
      };
    }
  }

  if (!photo && !vaultMedia) {
    if (opts.allowMissingReturnNull) {
      return null;
    }
    if (typeof window === "undefined" && !isContentReady() && looksLikeMediaCode(rawPhotoId)) {
      return {
        pendingClientLookup: true,
        rawPhotoId,
        currentRawPath: opts.currentRawPath,
        disciplineSlug,
        specialtySlug,
        projectSlug,
        galleryRoute: opts.currentRawPath,
        photo: null,
        projectDescription: "",
        resolvedImage: "",
        prevTarget: null,
        nextTarget: null,
        currentIndex: 1,
        totalPhotos: 1,
        isHidden: false,
      };
    }
    throw notFound({ routeId: rootRouteId });
  }

  // Videos do not have individual detail routes — redirect directly to video showcase page
  if (
    vaultMedia?.field === "video" ||
    normalizeDisciplineSlug(photo?.disciplineSlug || photo?.discipline || "") === "video"
  ) {
    const targetVideoUrl = vaultMedia
      ? buildMediaLiveDetailUrl(vaultMedia)
      : `/video/${projectSlug || "echo-prime"}`;
    redirectToCanonicalPath(targetVideoUrl, true);
  }

  const effectiveField = vaultMedia?.field || photo?.disciplineSlug || disciplineSlug;
  const effectiveCategory = vaultMedia
    ? vaultMedia.category
    : (photo?.specialtySlug ?? specialtySlug);
  const effectiveProjectSlug = vaultMedia
    ? vaultMedia.project
    : (photo?.projectSlug ?? projectSlug);
  const galleryRoute =
    vaultMedia?.assignedRoute ||
    (effectiveProjectSlug
      ? `/${effectiveField}/${effectiveCategory ? `${effectiveCategory}/` : ""}${effectiveProjectSlug}`
      : `/${effectiveField}/${effectiveCategory}`);
  const canonicalPhotoCode = vaultMedia?.dynamicCode || photo!.standardCode || photo!.code;

  const expectedCanonicalUrl = vaultMedia
    ? buildMediaLiveDetailUrl(vaultMedia)
    : photo?.canonicalPath ||
      buildPhotoUrl(effectiveField, effectiveCategory, effectiveProjectSlug, canonicalPhotoCode);

  const normalizedCurrent = opts.currentRawPath.replace(/\/+$/, "");
  if (normalizedCurrent !== expectedCanonicalUrl) {
    redirectToCanonicalPath(expectedCanonicalUrl, true);
  }

  const computed = buildLivePhotoViewState({
    photo: photo!,
    vaultMedia,
    disciplineSlug: effectiveField,
    specialtySlug: effectiveCategory,
    projectSlug: effectiveProjectSlug,
    galleryRoute,
    canonicalPhotoCode,
  });

  return {
    pendingClientLookup: false,
    rawPhotoId,
    currentRawPath: normalizedCurrent,
    disciplineSlug: effectiveField,
    specialtySlug: effectiveCategory,
    projectSlug: effectiveProjectSlug,
    galleryRoute,
    photo: computed.photo,
    projectDescription: computed.projectDescription,
    resolvedImage: computed.resolvedImage,
    prevTarget: computed.prevTarget,
    nextTarget: computed.nextTarget,
    currentIndex: computed.currentIndex,
    totalPhotos: computed.totalPhotos,
    isHidden: computed.isHidden,
    vaultMedia,
  };
}

function buildLivePhotoViewState(params: {
  photo: PhotoInventoryItem;
  vaultMedia?: VaultMediaItem;
  disciplineSlug: string;
  specialtySlug: string;
  projectSlug: string;
  galleryRoute: string;
  canonicalPhotoCode: string;
}) {
  const {
    photo,
    vaultMedia,
    disciplineSlug,
    specialtySlug,
    projectSlug,
    galleryRoute,
    canonicalPhotoCode,
  } = params;

  const allProjects = getStudioProjects();
  const parentProject = projectSlug
    ? allProjects.find(
        (p) => normalizeProjectSlug(p.title) === projectSlug || p.id === projectSlug,
      ) ||
      projects.find((p) => normalizeProjectSlug(p.title) === projectSlug || p.id === projectSlug)
    : undefined;

  const discPage = getPageByRoute(`/${disciplineSlug}`);
  const specPage = specialtySlug
    ? getPageByRoute(`/${disciplineSlug}/${specialtySlug}`)
    : undefined;
  const vaultPage = getPageByRoute(galleryRoute);
  const sameStaticProject =
    parentProject &&
    normalizeProjectSlug(parentProject.title || parentProject.id || "") ===
      normalizeProjectSlug(projectSlug);

  const client = photo.client || (sameStaticProject ? parentProject?.client : "") || "";
  const model =
    photo.model ||
    (sameStaticProject && parentProject
      ? Array.isArray(parentProject.models)
        ? parentProject.models.join(", ")
        : parentProject.models
      : "") ||
    "";
  const makeupArtist =
    photo.makeupArtist || (sameStaticProject ? parentProject?.makeupArtist : "") || "";
  const assistant = photo.assistant || (sameStaticProject ? parentProject?.assistant : "") || "";
  const year =
    vaultMedia?.year || photo.date || (sameStaticProject ? parentProject?.year : "") || "2024";
  const projectDescription =
    vaultPage?.descriptionEn || (sameStaticProject ? parentProject?.description : "") || "";
  const disciplineDisplayTitle =
    discPage?.name || photo.discipline || formatSlugLabel(disciplineSlug);
  const specialtyDisplayTitle =
    specPage?.name ||
    (sameStaticProject ? photo.subdiscipline : "") ||
    formatSlugLabel(specialtySlug);
  const projectDisplayTitle =
    vaultPage?.name ||
    (vaultMedia?.project ? formatSlugLabel(vaultMedia.project) : "") ||
    (sameStaticProject ? parentProject?.title : "") ||
    (specialtySlug === "posters" ? "Posters" : formatSlugLabel(projectSlug));

  const ext = extFromMediaSrc(photo.imgSrc);
  const dynamicImageFileName = vaultMedia?.title || `${canonicalPhotoCode}${ext}`;

  const resolvedPhoto: PhotoInventoryItem = {
    ...photo,
    code: canonicalPhotoCode,
    standardCode: canonicalPhotoCode,
    uniqueCode: vaultMedia?.uniqueCode || photo.uniqueCode,
    canonicalPath: vaultMedia
      ? buildMediaLiveDetailUrl(vaultMedia)
      : buildPhotoUrl(disciplineSlug, specialtySlug, projectSlug, canonicalPhotoCode),
    discipline: disciplineDisplayTitle,
    disciplineSlug,
    project: projectDisplayTitle,
    displayName: dynamicImageFileName,
    title: dynamicImageFileName,
    client: vaultMedia?.client ?? client,
    model: vaultMedia?.model ?? model,
    makeupArtist: vaultMedia?.makeupArtist ?? makeupArtist,
    assistant: vaultMedia?.assistant ?? assistant,
    date: String(year),
    subdiscipline: specialtyDisplayTitle,
    caption:
      vaultMedia?.caption ||
      photo.caption ||
      (sameStaticProject ? parentProject?.caption || parentProject?.description : "") ||
      "",
  };

  const resolvedImage = resolveInventoryImage(resolvedPhoto.imgSrc) || resolvedPhoto.imgSrc;

  // Sibling navigation built cleanly from Vault Media for this gallery route
  let prevTarget: SiblingNavTarget | null = null;
  let nextTarget: SiblingNavTarget | null = null;
  let currentIndex = 1;
  let totalPhotos = 1;

  const vaultSiblings = getGalleryMediaForRoute(galleryRoute);
  if (vaultSiblings.length > 0) {
    totalPhotos = vaultSiblings.length;
    const idx = vaultSiblings.findIndex(
      (m) =>
        m.dynamicCode.toUpperCase() === canonicalPhotoCode.toUpperCase() ||
        (vaultMedia?.uniqueCode && m.uniqueCode === vaultMedia.uniqueCode),
    );
    if (idx >= 0) {
      currentIndex = idx + 1;
      if (idx > 0) {
        prevTarget = {
          code: vaultSiblings[idx - 1].dynamicCode,
          url: buildMediaLiveDetailUrl(vaultSiblings[idx - 1]),
        };
      }
      if (idx < vaultSiblings.length - 1) {
        nextTarget = {
          code: vaultSiblings[idx + 1].dynamicCode,
          url: buildMediaLiveDetailUrl(vaultSiblings[idx + 1]),
        };
      }
    }
  } else if (projectSlug) {
    const projectPhotos = getPhotosByProject(projectSlug);
    totalPhotos = projectPhotos.length || 1;
    const idx = projectPhotos.findIndex(
      (p) =>
        (p.imgSrc && photo.imgSrc && p.imgSrc.toLowerCase() === photo.imgSrc.toLowerCase()) ||
        p.code.toUpperCase() === canonicalPhotoCode.toUpperCase() ||
        (p.standardCode && p.standardCode.toUpperCase() === canonicalPhotoCode.toUpperCase()),
    );
    if (idx >= 0) {
      currentIndex = idx + 1;
      if (idx > 0) {
        const prevItem = projectPhotos[idx - 1];
        const prevCode = prevItem.standardCode || prevItem.code;
        prevTarget = {
          code: prevCode,
          url: buildPhotoUrl(disciplineSlug, specialtySlug, projectSlug, prevCode),
        };
      }
      if (idx < projectPhotos.length - 1) {
        const nextItem = projectPhotos[idx + 1];
        const nextCode = nextItem.standardCode || nextItem.code;
        nextTarget = {
          code: nextCode,
          url: buildPhotoUrl(disciplineSlug, specialtySlug, projectSlug, nextCode),
        };
      }
    }
  }

  const isHidden = Boolean(vaultMedia?.isHidden) || isRouteOrAncestorHidden(galleryRoute);

  return {
    photo: resolvedPhoto,
    projectDescription,
    resolvedImage,
    prevTarget,
    nextTarget,
    currentIndex,
    totalPhotos,
    isHidden,
    vaultMedia,
  };
}

export function dedicatedPhotoHead(loaderData?: DedicatedPhotoLoaderData | null) {
  const locale = currentLocale();
  const photo = loaderData?.photo;
  if (!photo) {
    return pageHead({
      title: `${locale === "fa" ? "سیاوش اکبری" : "Siavash Akbari"} - ${loaderData?.rawPhotoId || (locale === "fa" ? "اثر" : "Artwork")}`,
      description:
        locale === "fa"
          ? "نمایش آثار سیاوش اکبری، طراح و عکاس."
          : "Artwork showcase by multidisciplinary designer & photographer Siavash Akbari.",
      path: loaderData?.currentRawPath || "/",
      type: "article",
    });
  }
  const photoCode = photo.code || "PHOTO";
  const projectTitle = photo.project || "Project";
  const displayHeading = localizedText(
    loaderData?.vaultMedia?.title || photo.displayName || photo.title || photoCode,
    loaderData?.vaultMedia?.titleFa,
    locale,
  ).text;
  const title = `${locale === "fa" ? "سیاوش اکبری" : "Siavash Akbari"} - ${displayHeading}`;
  const description =
    localizedText(
      loaderData?.vaultMedia?.caption || photo.caption,
      loaderData?.vaultMedia?.captionFa,
      locale,
    ).text ||
    loaderData?.projectDescription ||
    `Explore photo ${photoCode} from ${projectTitle} (${photo.date || "2024"}), creative showcase by multidisciplinary designer & photographer Siavash Akbari.`;

  return pageHead({
    title,
    description,
    path: photo.canonicalPath || loaderData?.currentRawPath || `/${photoCode}`,
    image: loaderData?.resolvedImage,
    type: "article",
    noIndex: loaderData?.isHidden,
    hasPersian: Boolean(
      loaderData?.vaultMedia?.titleFa?.trim() || loaderData?.vaultMedia?.captionFa?.trim(),
    ),
  });
}

export function computeInitialPhotoState(loaderData: DedicatedPhotoLoaderData) {
  return {
    notFound: false,
    photo: loaderData.photo,
    projectDescription: loaderData.projectDescription,
    resolvedImage: loaderData.resolvedImage,
    prevTarget: loaderData.prevTarget,
    nextTarget: loaderData.nextTarget,
    galleryRoute: loaderData.galleryRoute,
    disciplineSlug: loaderData.disciplineSlug,
    specialtySlug: loaderData.specialtySlug,
    projectSlug: loaderData.projectSlug,
    isHidden: loaderData.isHidden,
    vaultMedia: loaderData.vaultMedia,
  };
}

export function computeClientPhotoState(loaderData: DedicatedPhotoLoaderData) {
  if (typeof window === "undefined") {
    return computeInitialPhotoState(loaderData);
  }

  const vMedia =
    getMediaByCode(loaderData.photo?.code || loaderData.rawPhotoId) ||
    getMediaByCode(loaderData.photo?.standardCode || "") ||
    getMediaByCode(loaderData.photo?.uniqueCode || "");

  const deletedMediaKeys = getDeletedVaultMediaKeys();
  const extractedUnique =
    loaderData.photo?.uniqueCode || loaderData.rawPhotoId.match(/^(\d{4})(?:-|$)/)?.[1] || "";
  const isDeletedMedia = Boolean(
    !vMedia &&
    extractedUnique &&
    (deletedMediaKeys.has(`media-${extractedUnique}`.toLowerCase()) ||
      deletedMediaKeys.has(extractedUnique.toLowerCase())),
  );
  if (isDeletedMedia || (loaderData.pendingClientLookup && !vMedia)) {
    let fallbackPhoto = isDeletedMedia
      ? undefined
      : getPhotoItemBySlugOrCode(
          loaderData.rawPhotoId,
          loaderData.disciplineSlug,
          loaderData.specialtySlug || undefined,
          loaderData.projectSlug || undefined,
        );
    if (
      fallbackPhoto?.uniqueCode &&
      (deletedMediaKeys.has(`media-${fallbackPhoto.uniqueCode}`.toLowerCase()) ||
        deletedMediaKeys.has(fallbackPhoto.uniqueCode.toLowerCase()))
    ) {
      fallbackPhoto = undefined;
    }
    if (!fallbackPhoto) {
      return {
        notFound: true,
        photo: null,
        projectDescription: "",
        resolvedImage: "",
        prevTarget: null,
        nextTarget: null,
        galleryRoute: loaderData.galleryRoute,
        disciplineSlug: loaderData.disciplineSlug,
        specialtySlug: loaderData.specialtySlug,
        projectSlug: loaderData.projectSlug,
        isHidden: false,
        vaultMedia: undefined,
      };
    }
  }

  const effectiveField = vMedia?.field || loaderData.disciplineSlug;
  const effectiveCat = vMedia ? vMedia.category : loaderData.specialtySlug;
  const effectiveProj = vMedia ? vMedia.project : loaderData.projectSlug;
  const galleryRoute = vMedia?.assignedRoute || loaderData.galleryRoute;
  const canonicalCode =
    vMedia?.dynamicCode ||
    loaderData.photo?.standardCode ||
    loaderData.photo?.code ||
    loaderData.rawPhotoId;

  const basePhoto = vMedia
    ? synthesizePhotoFromVault(vMedia)
    : getPhotoItemBySlugOrCode(
        canonicalCode,
        effectiveField,
        effectiveCat || undefined,
        effectiveProj || undefined,
      ) || loaderData.photo;

  if (!basePhoto) {
    return {
      notFound: true,
      photo: null,
      projectDescription: "",
      resolvedImage: "",
      prevTarget: null,
      nextTarget: null,
      galleryRoute,
      disciplineSlug: effectiveField,
      specialtySlug: effectiveCat,
      projectSlug: effectiveProj,
      isHidden: false,
      vaultMedia: undefined,
    };
  }

  const state = buildLivePhotoViewState({
    photo: basePhoto,
    vaultMedia: vMedia,
    disciplineSlug: effectiveField,
    specialtySlug: effectiveCat,
    projectSlug: effectiveProj,
    galleryRoute,
    canonicalPhotoCode: canonicalCode,
  });

  return {
    notFound: false,
    ...state,
    galleryRoute,
    disciplineSlug: effectiveField,
    specialtySlug: effectiveCat,
    projectSlug: effectiveProj,
  };
}
