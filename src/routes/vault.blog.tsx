import { BlogCover } from "@/components/BlogCover";
import { VaultDeleteButton } from "@/components/vault/VaultDeleteButton";
import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Plus, Edit3, Search, X, Check, ExternalLink, Bot, Download } from "lucide-react";
import {
  getStudioBlogPosts,
  saveStudioBlogPost,
  deleteStudioBlogPost,
  subscribeToStudioStore,
} from "@/lib/studio-store";
import type { BlogBlock, StudioBlogItem } from "@/types/admin";
import { BlogBlocksEditor } from "@/components/vault/BlogBlocksEditor";
import { blogMediaUrls, uploadBlogMedia } from "@/lib/blog-media";
import { queueMediaCleanup, retryPendingMediaCleanup } from "@/lib/media-cleanup";
import { waitForPublishedContentSave } from "@/lib/published-store";
import { BLOG_CATEGORIES, type BlogCategory } from "@/data/blog-posts";

export const Route = createFileRoute("/vault/blog")({
  component: AdminBlogView,
});

function AdminBlogView() {
  const [posts, setPosts] = useState<StudioBlogItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("all");
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<StudioBlogItem | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [titleFa, setTitleFa] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState<BlogCategory>("my-blogs");
  const [coverImage, setCoverImage] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [excerptFa, setExcerptFa] = useState("");
  const [blocks, setBlocks] = useState<BlogBlock[]>([]);
  const [uploadProgress, setUploadProgress] = useState("");
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [cleanupError, setCleanupError] = useState("");
  const [readTime, setReadTime] = useState("4 min read");
  const [isPublished, setIsPublished] = useState(true);
  const [aiSummary, setAiSummary] = useState("");
  const [aiSummaryFa, setAiSummaryFa] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [tagsInputFa, setTagsInputFa] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [seoDescriptionFa, setSeoDescriptionFa] = useState("");
  const [coverAltEn, setCoverAltEn] = useState("");
  const [coverAltFa, setCoverAltFa] = useState("");
  const [authorNameFa, setAuthorNameFa] = useState("");
  const [authorBioFa, setAuthorBioFa] = useState("");
  const [authorNameEn, setAuthorNameEn] = useState("Siavash Akbari");
  const [authorBioEn, setAuthorBioEn] = useState("");
  const [categoryLabelEn, setCategoryLabelEn] = useState("");
  const [categoryLabelFa, setCategoryLabelFa] = useState("");
  const [readTimeFa, setReadTimeFa] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    setPosts(getStudioBlogPosts());
    void retryPendingMediaCleanup().catch((error) => {
      setCleanupError(error instanceof Error ? error.message : "Could not remove unused uploads.");
    });
    return subscribeToStudioStore(() => setPosts(getStudioBlogPosts()));
  }, []);

  const openNewPostForm = () => {
    setSaveError("");
    setEditingPost(null);
    setTitle("");
    setTitleFa("");
    setSlug("");
    setCategory("my-blogs");
    setCoverImage(
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    );
    setExcerpt("");
    setExcerptFa("");
    setBlocks([]);
    setUploadedUrls([]);
    setReadTime("4 min read");
    setIsPublished(true);
    setAiSummary("");
    setAiSummaryFa("");
    setTagsInput("Visual Identity, Art Direction, Editorial");
    setTagsInputFa("هویت بصری, مدیریت هنری, مقاله");
    setSeoDescription("");
    setSeoDescriptionFa("");
    setCoverAltEn("");
    setCoverAltFa("");
    setAuthorNameFa("");
    setAuthorBioFa("");
    setAuthorNameEn("Siavash Akbari");
    setAuthorBioEn("");
    setCategoryLabelEn("");
    setCategoryLabelFa("");
    setReadTimeFa("");
    setIsEditorOpen(true);
  };

  const openEditPostForm = (post: StudioBlogItem) => {
    setSaveError("");
    setEditingPost(post);
    setTitle(post.title);
    setTitleFa(post.titleFa || "");
    setSlug(post.slug);
    setCategory(post.category);
    setCoverImage(post.coverImage);
    setExcerpt(post.excerpt);
    setExcerptFa(post.excerptFa || "");
    setBlocks(
      post.blocks ??
        (post.contentMarkdown || post.contentMarkdownFa
          ? [
              {
                id: crypto.randomUUID(),
                kind: "text",
                en: post.contentMarkdown || "",
                fa: post.contentMarkdownFa || "",
              },
            ]
          : []),
    );
    setUploadedUrls([]);
    setReadTime(post.readTime);
    setIsPublished(post.published);
    setAiSummary(post.aiSummary || "");
    setAiSummaryFa(post.aiSummaryFa || "");
    setTagsInput((post.tags || []).join(", "));
    setTagsInputFa((post.tagsFa || []).join(", "));
    setSeoDescription(post.seoDescription || "");
    setSeoDescriptionFa(post.seoDescriptionFa || "");
    setCoverAltEn(post.coverAltEn || "");
    setCoverAltFa(post.coverAltFa || "");
    setAuthorNameFa(post.author?.nameFa || "");
    setAuthorBioFa(post.author?.bioFa || "");
    setAuthorNameEn(post.author?.name || "Siavash Akbari");
    setAuthorBioEn(post.author?.bio || "");
    setCategoryLabelEn(post.categoryLabel || "");
    setCategoryLabelFa(post.categoryLabelFa || "");
    setReadTimeFa(post.readTimeFa || "");
    setIsEditorOpen(true);
  };

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    if (!editingPost) {
      setSlug(
        newTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
      );
    }
  };

  const changeBlocks = (next: BlogBlock[]) => {
    setBlocks(next);
    const text = next
      .filter((block) => block.kind === "text")
      .map((block) => block.en)
      .join(" ");
    setReadTime(`${Math.max(1, Math.ceil((text.match(/\S+/g)?.length ?? 0) / 180))} min read`);
  };

  const uploadMedia = async (file: File, cover = false) => {
    setSaveError("");
    setUploadProgress("Preparing media…");
    try {
      const media = await uploadBlogMedia(file, setUploadProgress);
      setUploadedUrls((urls) => [...urls, media.url]);
      if (cover) setCoverImage(media.url);
      else
        setBlocks((current) => [...current, { ...media, id: crypto.randomUUID(), en: "", fa: "" }]);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploadProgress("");
    }
  };

  const cleanupMedia = async (urls: string[]) => {
    try {
      queueMediaCleanup(urls);
      await retryPendingMediaCleanup();
      setCleanupError("");
    } catch (error) {
      setCleanupError(error instanceof Error ? error.message : "Could not remove unused uploads.");
    }
  };

  const closeEditor = () => {
    setIsEditorOpen(false);
    void cleanupMedia(uploadedUrls);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || uploadProgress || !title.trim() || !slug.trim()) return;
    if (
      slug.trim() !== editingPost?.slug &&
      getStudioBlogPosts().some((post) => post.slug === slug.trim())
    ) {
      setSaveError("An article already uses this URL slug.");
      return;
    }

    const matchedCat = BLOG_CATEGORIES.find((c) => c.key === category);

    const parsedTags = tagsInput
      .split(/[,،]/)
      .map((t) => t.trim().replace(/^#+/, ""))
      .filter(Boolean);

    const parsedTagsFa = tagsInputFa
      .split(/[,،]/)
      .map((t) => t.trim().replace(/^#+/, ""))
      .filter(Boolean);

    const postToSave: StudioBlogItem = {
      ...editingPost,
      slug: slug.trim(),
      title: title.trim(),
      titleFa: titleFa.trim() || undefined,
      excerpt: excerpt.trim(),
      excerptFa: excerptFa.trim() || undefined,
      category,
      categoryLabel:
        categoryLabelEn.trim() ||
        matchedCat?.label ||
        (category === "my-blogs" ? "My Blogs" : "News"),
      categoryLabelFa: categoryLabelFa.trim() || matchedCat?.labelFa,
      coverImage: coverImage.trim(),
      coverAltEn: coverAltEn.trim(),
      coverAltFa: coverAltFa.trim(),
      publishedAt: editingPost ? editingPost.publishedAt : new Date().toISOString().split("T")[0],
      readTime,
      readTimeFa: readTimeFa.trim() || undefined,
      contentMarkdown: "",
      contentMarkdownFa: undefined,
      blocks,
      published: isPublished,
      aiSummary: aiSummary.trim() || undefined,
      aiSummaryFa: aiSummaryFa.trim() || undefined,
      seoDescription: seoDescription.trim() || undefined,
      seoDescriptionFa: seoDescriptionFa.trim() || undefined,
      tags: parsedTags.length > 0 ? parsedTags : ["Editorial", "Design", "Studio"],
      tagsFa: parsedTagsFa.length > 0 ? parsedTagsFa : undefined,
      author: {
        ...(editingPost?.author || {
          name: "Siavash Akbari",
          role: "Photographer, Designer & Creative Director",
          roleFa: "عکاس، طراح و مدیر هنری",
          avatar: "/og.jpg",
          bio: "Multidisciplinary designer and photographer based in Esfahan, focusing on minimal aesthetics, visual identity systems, and contemporary art direction.",
        }),
        name: authorNameEn.trim() || "Siavash Akbari",
        bio: authorBioEn.trim() || undefined,
        nameFa: authorNameFa.trim() || undefined,
        bioFa: authorBioFa.trim() || undefined,
      },
    };

    setSaving(true);
    setSaveError("");
    try {
      saveStudioBlogPost(postToSave, editingPost?.slug);
      await waitForPublishedContentSave();
      const retained = new Set(blogMediaUrls(postToSave));
      await cleanupMedia(
        [...uploadedUrls, ...(editingPost ? blogMediaUrls(editingPost) : [])].filter(
          (url) => !retained.has(url),
        ),
      );
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Article could not be saved.");
      return;
    } finally {
      setSaving(false);
    }
    setPosts(getStudioBlogPosts());
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setIsEditorOpen(false);
    }, 800);
  };

  const handleDelete = async (postSlug: string, postTitle: string) => {
    if (window.confirm(`Are you sure you want to delete blog post "${postTitle}"?`)) {
      const post = posts.find((item) => item.slug === postSlug);
      try {
        deleteStudioBlogPost(postSlug);
        await waitForPublishedContentSave();
        setPosts(getStudioBlogPosts());
        if (post) await cleanupMedia(blogMediaUrls(post));
      } catch (error) {
        setSaveError(error instanceof Error ? error.message : "Article could not be deleted.");
      }
    }
  };

  const handleExportJSON = () => {
    const dataStr =
      "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(posts, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute(
      "download",
      `siavash_blog_posts_${new Date().toISOString().slice(0, 10)}.json`,
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const filteredPosts = posts.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.titleFa && p.titleFa.includes(searchQuery));
    const matchesCategory =
      selectedCategoryFilter === "all" || p.category === selectedCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {cleanupError && (
        <div
          role="status"
          className="flex flex-wrap items-center gap-3 rounded-lg border border-amber-400/30 p-3 text-amber-200"
        >
          {cleanupError}
          <button type="button" className="underline" onClick={() => void cleanupMedia([])}>
            Retry removal
          </button>
        </div>
      )}
      {!isEditorOpen && saveError && (
        <p role="alert" className="text-red-300">
          {saveError}
        </p>
      )}
      {/* Header and Action */}
      <div className="vault-page-header">
        <div>
          <h1 className="vault-page-title">Editorial & Blog Manager</h1>
          <p className="vault-page-description">
            Write architectural essays, design theories, and studio news with AI Search / GEO
            optimization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportJSON}
            className="vault-secondary-button"
            title="Download JSON backup of all blog posts"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
          <button onClick={openNewPostForm} className="vault-primary-button">
            <Plus className="w-4 h-4" />
            <span>Write New Article</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-xl bg-[#121212] border border-white/10">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            aria-label="Search articles"
            placeholder="Search articles by title, slug, or Persian heading..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#2CE3C0]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 text-xs">
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategoryFilter(cat.key)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategoryFilter === cat.key
                  ? "bg-[#2CE3C0] text-black font-semibold"
                  : "text-neutral-400 hover:text-white bg-white/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Table */}
      <div className="rounded-2xl border border-white/10 bg-[#121212] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-neutral-300">
            <thead className="bg-[#181818] border-b border-white/10 text-neutral-400 font-mono uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Article</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Published</th>
                <th className="py-3.5 px-4">Read Time</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredPosts.map((post) => (
                <tr key={post.slug} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <BlogCover
                        src={post.coverImage || "/og.jpg"}
                        alt=""
                        className="w-12 h-12 rounded-lg object-cover bg-black shrink-0 border border-white/10"
                      />
                      <div>
                        <div className="font-bold text-white hover:text-[#2CE3C0] transition-colors">
                          {post.title}
                        </div>
                        <div className="text-[11px] text-neutral-500 font-mono mt-0.5">
                          /blog/{post.slug}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-neutral-300">
                      {post.categoryLabel}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-mono text-neutral-400">{post.publishedAt}</td>
                  <td className="py-4 px-4 text-neutral-400">{post.readTime}</td>
                  <td className="py-4 px-4">
                    {post.published ? (
                      <span className="inline-flex items-center gap-1.5 text-[#2CE3C0] font-medium text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2CE3C0]" />
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-neutral-500 text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
                        Draft
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="vault-icon-button"
                        title="View live article"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => openEditPostForm(post)}
                        className="vault-icon-button"
                        title="Edit article"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <VaultDeleteButton
                        label={"Delete article: " + post.title}
                        onClick={() => handleDelete(post.slug, post.title)}
                        title="Delete article"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Blog Editor Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#121212] border border-white/15 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#161616]">
              <div>
                <h2 className="text-lg font-bold text-white">
                  {editingPost ? "Edit Article" : "Write New Article"}
                </h2>
                <p className="text-xs text-neutral-400">
                  Publish rich editorial essays with automated AI search (GEO) summaries.
                </p>
              </div>
              <button
                onClick={closeEditor}
                disabled={saving || !!uploadProgress || saveSuccess}
                className="vault-icon-button"
                aria-label="Close article editor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSave}
              className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 text-xs"
            >
              {/* Titles & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                    Article Title (English) *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. Architectural Rhythm in Design"
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-[#2CE3C0]"
                  />
                </div>

                <div>
                  <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                    عنوان مقاله (فارسی)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={titleFa}
                    onChange={(e) => setTitleFa(e.target.value)}
                    placeholder="عنوان به فارسی..."
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-[#2CE3C0]"
                  />
                </div>
              </div>

              {/* Slug & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                    URL Slug (/blog/[slug]) *
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="architectural-rhythm-in-design"
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3.5 py-2.5 font-mono text-[#2CE3C0] focus:outline-none focus:border-[#2CE3C0]"
                  />
                </div>

                <div>
                  <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                    Category Pillar
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BlogCategory)}
                    className="w-full bg-[#181818] border border-white/15 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-[#2CE3C0]"
                  >
                    <option value="my-blogs">My Blogs (وبلاگ من)</option>
                    <option value="news">News (اخبار)</option>
                  </select>
                </div>
              </div>

              {/* Cover Image URL */}
              <div>
                {coverImage && (
                  <img
                    src={coverImage}
                    alt={coverAltEn || "Cover preview"}
                    className="mb-3 max-h-48 rounded-lg object-contain"
                  />
                )}
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <label>
                    Upload or replace cover{" "}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={!!uploadProgress || saving}
                      onChange={(event) => {
                        const file = event.currentTarget.files?.[0];
                        event.currentTarget.value = "";
                        if (file?.type.startsWith("image/")) void uploadMedia(file, true);
                      }}
                    />
                  </label>
                  {coverImage && (
                    <VaultDeleteButton label="Remove cover" onClick={() => setCoverImage("")}>
                      Remove cover
                    </VaultDeleteButton>
                  )}
                </div>
                <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                  Cover Image URL
                </label>
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-3.5 py-2 text-white focus:outline-none focus:border-[#2CE3C0]"
                />
              </div>

              {/* Excerpts */}
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-white/10 p-4 sm:grid-cols-2">
                <label className="text-xs text-neutral-400">
                  Cover alternative text (English)
                  <input
                    dir="ltr"
                    value={coverAltEn}
                    onChange={(e) => setCoverAltEn(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  Cover alternative text (Persian)
                  <input
                    dir="rtl"
                    lang="fa"
                    value={coverAltFa}
                    onChange={(e) => setCoverAltFa(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 font-farsi text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  Category display label (English)
                  <input
                    dir="ltr"
                    value={categoryLabelEn}
                    onChange={(e) => setCategoryLabelEn(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  Category display label (Persian)
                  <input
                    dir="rtl"
                    lang="fa"
                    value={categoryLabelFa}
                    onChange={(e) => setCategoryLabelFa(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 font-farsi text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  Read time (Persian)
                  <input
                    dir="rtl"
                    lang="fa"
                    value={readTimeFa}
                    onChange={(e) => setReadTimeFa(e.target.value)}
                    placeholder="مثلاً ۴ دقیقه مطالعه"
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 font-farsi text-white"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-xl border border-white/10 p-4 sm:grid-cols-2">
                <label className="text-xs text-neutral-400">
                  SEO description (English)
                  <textarea
                    dir="ltr"
                    rows={3}
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  SEO description (Persian)
                  <textarea
                    dir="rtl"
                    lang="fa"
                    rows={3}
                    value={seoDescriptionFa}
                    onChange={(e) => setSeoDescriptionFa(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 font-farsi text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  Author display name (English)
                  <input
                    dir="ltr"
                    value={authorNameEn}
                    onChange={(e) => setAuthorNameEn(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  Author display name (Persian)
                  <input
                    dir="rtl"
                    lang="fa"
                    value={authorNameFa}
                    onChange={(e) => setAuthorNameFa(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 font-farsi text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  Author bio (English)
                  <textarea
                    dir="ltr"
                    rows={3}
                    value={authorBioEn}
                    onChange={(e) => setAuthorBioEn(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 text-white"
                  />
                </label>
                <label className="text-xs text-neutral-400">
                  Author bio (Persian)
                  <textarea
                    dir="rtl"
                    lang="fa"
                    rows={3}
                    value={authorBioFa}
                    onChange={(e) => setAuthorBioFa(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-black/50 p-2 font-farsi text-white"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                    Short Excerpt / Teaser (English)
                  </label>
                  <textarea
                    rows={2}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="2-sentence teaser for card previews..."
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3.5 py-2 text-white focus:outline-none focus:border-[#2CE3C0]"
                  />
                </div>

                <div>
                  <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                    خلاصه کوتاه (فارسی)
                  </label>
                  <textarea
                    rows={2}
                    dir="rtl"
                    value={excerptFa}
                    onChange={(e) => setExcerptFa(e.target.value)}
                    placeholder="خلاصه برای نمایش در کارت..."
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3.5 py-2 text-white focus:outline-none focus:border-[#2CE3C0]"
                  />
                </div>
              </div>

              {/* AI Search & GEO Optimization Summary (Dual English & Farsi) */}
              <div className="p-4 rounded-xl bg-[#2CE3C0]/5 border border-[#2CE3C0]/25 space-y-3">
                <div className="flex items-center gap-2 text-[#2CE3C0] font-semibold">
                  <Bot className="w-4 h-4" />
                  <span>
                    AI Search / GEO Citation Summary (ChatGPT, Perplexity & Google AI Overviews)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5 text-[11px]">
                      AI Summary (English)
                    </label>
                    <textarea
                      rows={3}
                      value={aiSummary}
                      onChange={(e) => setAiSummary(e.target.value)}
                      placeholder="Direct, factual 40-word summary structured for LLM answer engines to quote in English..."
                      className="w-full bg-black/60 border border-white/10 rounded-lg px-3.5 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#2CE3C0]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5 text-[11px]">
                      خلاصه هوش مصنوعی (فارسی)
                    </label>
                    <textarea
                      rows={3}
                      dir="rtl"
                      value={aiSummaryFa}
                      onChange={(e) => setAiSummaryFa(e.target.value)}
                      placeholder="خلاصه فکت‌محور برای پاسخ موتورهای جستجوی هوش مصنوعی به زبان فارسی..."
                      className="w-full bg-black/60 border border-white/10 rounded-lg px-3.5 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#2CE3C0]"
                    />
                  </div>
                </div>
              </div>

              {/* Categorized Tags / Hashtags (Dual English & Farsi) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                    Categorized Tags / Hashtags (English, comma-separated)
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="e.g. Visual Identity, Art Direction, Editorial"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3.5 py-2 text-white focus:outline-none focus:border-[#2CE3C0]"
                  />
                  <p className="text-[10px] text-neutral-500 mt-1">
                    Displays at the end of the article as #Tag badges
                  </p>
                </div>

                <div>
                  <label className="block font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                    هشتگ‌ها / دسته‌بندی‌ها (فارسی، جداشده با کاما)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={tagsInputFa}
                    onChange={(e) => setTagsInputFa(e.target.value)}
                    placeholder="مثال: هویت بصری, عکاسی, مدیریت هنری"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3.5 py-2 text-white focus:outline-none focus:border-[#2CE3C0]"
                  />
                  <p className="text-[10px] text-neutral-500 mt-1" dir="rtl">
                    در انتهای مقاله با # هشتگ نمایش داده می‌شود
                  </p>
                </div>
              </div>

              <fieldset disabled={saving || !!uploadProgress}>
                <BlogBlocksEditor blocks={blocks} onChange={changeBlocks} onUpload={uploadMedia} />
              </fieldset>
              {uploadProgress && <p role="status">{uploadProgress}</p>}

              {/* Publication Status */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="published-check"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="rounded border-white/20 bg-black/50 text-[#2CE3C0] focus:ring-[#2CE3C0]"
                />
                <label htmlFor="published-check" className="text-neutral-300 cursor-pointer">
                  Publish article immediately (Uncheck to save as draft)
                </label>
              </div>

              {/* Footer Buttons */}
              {saveError && (
                <p role="alert" className="text-red-300">
                  {saveError}
                </p>
              )}
              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeEditor}
                  disabled={saving || !!uploadProgress || saveSuccess}
                  className="px-4 py-2.5 rounded-lg border border-white/15 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || saveSuccess || !!uploadProgress}
                  className="px-5 py-2.5 rounded-lg bg-[#2CE3C0] hover:bg-[#2CE3C0]/90 text-black font-bold flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(44,227,192,0.3)]"
                >
                  {saveSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Article Saved!</span>
                    </>
                  ) : (
                    <span>
                      {saving ? "Saving…" : editingPost ? "Update Article" : "Publish Article"}
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
