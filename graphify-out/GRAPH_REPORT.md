# Graph Report - Creative Showcase Studio  (2026-12-06)

## Corpus Check
- 156 files · ~220,234 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1518 nodes · 3628 edges · 70 communities (61 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4478595b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.index.tsx
- normalizeDisciplineSlug
- vault.invoices.tsx
- DedicatedPhotoView.tsx
- visual-identity-assets.ts
- localizedText
- routeTree.gen.ts
- about.tsx
- webcodecs-transcoder.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- studio-store.ts
- compilerOptions
- components.json
- locale.ts
- test-all-routes-live.mjs
- $discipline.$specialty.$project.index.tsx
- ping
- package.json
- vite.config.ts
- vault.pages.tsx
- api.private-content.ts
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- admin.tsx
- recover-and-compress.mjs
- api.contact.ts
- brand-discovery.tsx
- lucide-react
- react
- BinaryBannerCanvas.tsx
- grow-to-band.mjs
- @tanstack/react-router
- vault.site-content.tsx
- scripts
- compress-images.mjs
- published-store.ts
- local-media-db.ts
- migrate-bilingual-content.mjs
- vault.media.tsx
- sitemap[.]xml.ts
- media-sizing.ts
- test-vault-ssr-first-render.mjs
- AboutPage
- ref_node_fs
- expandable-gallery.tsx
- UI02_HorizontalScroll.tsx
- SelectedWork
- admin.blog.tsx
- admin.index.tsx
- admin.inventory.tsx
- portfolio-schema.ts
- vercel-blob-content.server.ts
- admin.invoices.tsx
- seo.ts
- inventory-assets.ts
- admin.projects.tsx
- taxonomy.ts
- vault.blog.tsx
- __root.tsx
- start.ts
- vault.index.tsx
- Register

## God Nodes (most connected - your core abstractions)
1. `useLocale()` - 54 edges
2. `localizedText()` - 49 edges
3. `@tanstack/react-router` - 45 edges
4. `react` - 43 edges
5. `normalizeProjectSlug()` - 37 edges
6. `getVaultPages()` - 36 edges
7. `FileRoutesByPath` - 35 edges
8. `isContentReady()` - 34 edges
9. `withLocale()` - 33 edges
10. `currentLocale()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `getCustomTaxonomy()` --calls--> `isContentReady()`  [EXTRACTED]
  src/lib/studio-store.ts → src/lib/published-store.ts
- `errorMiddleware` --calls--> `renderErrorPage()`  [EXTRACTED]
  src/start.ts → src/lib/error-page.ts
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts
- `Timeline()` --calls--> `aboutMilestones()`  [EXTRACTED]
  src/routes/about.tsx → src/lib/about-milestones.ts
- `Route` --calls--> `validateSiteContent()`  [EXTRACTED]
  src/routes/api.content.ts → src/lib/site-content.ts

## Import Cycles
- None detected.

## Communities (70 total, 9 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.18
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.15
Nodes (27): projects, resolveInventoryImage(), getPublishedArray(), getDeletedProjectIds(), getStudioProjects(), getGalleryMediaForRoute(), getVaultPages(), isRouteOrAncestorHidden() (+19 more)

### Community 3 - "normalizeDisciplineSlug"
Cohesion: 0.16
Nodes (20): DedicatedPhotoLoaderData, looksLikeMediaCode(), redirectToCanonicalPath(), codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug() (+12 more)

### Community 4 - "vault.invoices.tsx"
Cohesion: 0.13
Nodes (20): SIGNATURE_DATA_URL, Logo(), loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken(), supabase, PrivateVaultData, PrivateVaultSnapshot (+12 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.25
Nodes (23): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), resolveDedicatedPhotoLoader() (+15 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "localizedText"
Cohesion: 0.15
Nodes (29): motion, react, ContactForm(), ContactFormValues, TOPICS, coverTileImage(), DisciplinesMarquee(), detectedScript() (+21 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (45): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+37 more)

### Community 9 - "about.tsx"
Cohesion: 0.06
Nodes (21): ABOUT_EDITORIAL_FIELDS, CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, CREATIVE_SKILLS, easeOut (+13 more)

### Community 10 - "webcodecs-transcoder.ts"
Cohesion: 0.20
Nodes (13): mp4-muxer@^5.2.2, mp4box@^2.5.0, mp4-muxer, mp4box, extractVideoSamples(), isWebCodecsSupported(), ParsedVideo, parseFile() (+5 more)

### Community 11 - "generate-sitemap.mjs"
Cohesion: 0.10
Nodes (23): allEntries, assetPages, blogMatches, blogPages, blogPostsFile, buildDynamicCode(), cleanSegment(), escapeXml() (+15 more)

### Community 12 - "test-all-vault-connectivity.mjs"
Cohesion: 0.09
Nodes (23): cleanSegment(), codeSet, __dirname, endMatch, errors, fieldOptionsSet, __filename, invContent (+15 more)

### Community 13 - "generate-architecture-map.mjs"
Cohesion: 0.11
Nodes (22): arrayStr, buildDynamicCode(), cleanSegment(), __dirname, endMatch, extFromSrc(), __filename, initPagesMatch (+14 more)

### Community 14 - "dependencies"
Cohesion: 0.07
Nodes (27): dependencies, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, motion@^12.42.2, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0 (+19 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.16
Nodes (31): extFromMediaSrc(), vercelMediaPath(), resolveMediaTitle(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode(), cleanSegment(), computeVaultDiagnostics() (+23 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "studio-store.ts"
Cohesion: 0.09
Nodes (25): Project, contentStorage, isVercelContentBackend, CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem(), deleteCustomPhotoAsset() (+17 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "locale.ts"
Cohesion: 0.17
Nodes (19): NotFoundPage(), consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, isNonPublicPath(), localeFromPath(), LocaleState, requestLocales (+11 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.27
Nodes (13): projectBackButtonClass, projectBackButtonMobileClass, isContentReady(), buildGalleryItemsForProject(), CombinedLoaderData, computeClientProjectState(), computeInitialProjectState(), findMatchingProject() (+5 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.09
Nodes (31): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+23 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, @tanstack/react-start@^1.169.4, vite-tsconfig-paths@^6.0.2, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, @tailwindcss/vite, @tanstack/react-start, vite (+5 more)

### Community 26 - "vault.pages.tsx"
Cohesion: 0.12
Nodes (25): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps (+17 more)

### Community 27 - "api.private-content.ts"
Cohesion: 0.43
Nodes (7): readVercelPrivateContent(), readWithEtag(), saveVercelPrivateContent(), validatePrivateData(), headers, json(), Route

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "api.contact.ts"
Cohesion: 0.36
Nodes (7): sendTelegram(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 34 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 35 - "lucide-react"
Cohesion: 0.22
Nodes (8): lucide-react, CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, InteractiveHoverButton, InteractiveHoverButtonProps, Locale

### Community 36 - "react"
Cohesion: 0.11
Nodes (27): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+19 more)

### Community 37 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "@tanstack/react-router"
Cohesion: 0.21
Nodes (12): @tanstack/react-router, CoverTile(), CoverTileProps, LanguageSwitch(), HiddenPageNotice(), HiddenPageNoticeProps, PageHeader(), EqualCardItem (+4 more)

### Community 40 - "vault.site-content.tsx"
Cohesion: 0.13
Nodes (20): AboutMilestonesEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones(), validateMilestones() (+12 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "published-store.ts"
Cohesion: 0.20
Nodes (23): PublishedPageLoading(), LiquidWaveSpinner(), PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, discardPendingContentSave(), flushContentSave() (+15 more)

### Community 44 - "local-media-db.ts"
Cohesion: 0.21
Nodes (17): UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard(), VideoShowcaseItem, deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl() (+9 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.73
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "vault.media.tsx"
Cohesion: 0.24
Nodes (16): CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup() (+8 more)

### Community 47 - "sitemap[.]xml.ts"
Cohesion: 0.20
Nodes (10): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile(), escapeXml() (+2 more)

### Community 48 - "media-sizing.ts"
Cohesion: 0.33
Nodes (10): compressVideoToStudioSpec(), computeStudioVideoDimensions(), getVideoExt(), pickRecorderMimeType(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile() (+2 more)

### Community 49 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 50 - "AboutPage"
Cohesion: 0.27
Nodes (11): AboutPage(), createDefaultFilters(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection(), t(), Timeline() (+3 more)

### Community 51 - "ref_node_fs"
Cohesion: 0.20
Nodes (3): typescript@^5.8.3, typescript, browser()

### Community 52 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 53 - "UI02_HorizontalScroll.tsx"
Cohesion: 0.48
Nodes (6): GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps

### Community 54 - "SelectedWork"
Cohesion: 0.70
Nodes (5): SelectedWork(), WorkImage(), WorkLink(), WorkMetadata(), WorkOrbit()

### Community 58 - "portfolio-schema.ts"
Cohesion: 0.18
Nodes (11): trackCommissionInquiryFromAsset(), trackCreditClick(), Window, DISCIPLINE_CODE_MAP, DISCIPLINE_QUICK_TAGS, DISCIPLINE_ROLE_MATRIX, DisciplineCode, DisciplineRoleDefinition (+3 more)

### Community 59 - "vercel-blob-content.server.ts"
Cohesion: 0.22
Nodes (17): @supabase/supabase-js, @vercel/blob, blobCredentials(), notifyIndexNow(), validateSnapshot(), SITE_CONTENT_KEY, requireVaultAdmin(), initializeVercelPublishedContent() (+9 more)

### Community 61 - "seo.ts"
Cohesion: 0.18
Nodes (26): BackToTop(), currentLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH (+18 more)

### Community 62 - "inventory-assets.ts"
Cohesion: 0.16
Nodes (17): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI01_VerticalScroll() (+9 more)

### Community 64 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 65 - "vault.blog.tsx"
Cohesion: 0.13
Nodes (21): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+13 more)

### Community 66 - "__root.tsx"
Cohesion: 0.11
Nodes (17): DisciplineCircleMap(), ROOTS, DISCIPLINES, SITE_NAME, TWITTER_HANDLE, subscribeToVaultStore(), CloseIcon(), computeVisibleNavItems() (+9 more)

### Community 67 - "start.ts"
Cohesion: 0.15
Nodes (15): withRequestLocale(), collections, preparePublishedSeo(), RecordData, records(), commitSnapshot(), ContentSnapshot, PUBLIC_CONTENT_KEYS (+7 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `localizedText` to `$discipline.$specialty.index.tsx`, `normalizeDisciplineSlug`, `vault.invoices.tsx`, `DedicatedPhotoView.tsx`, `about.tsx`, `dependencies`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `vault.pages.tsx`, `brand-discovery.tsx`, `lucide-react`, `react`, `BinaryBannerCanvas.tsx`, `@tanstack/react-router`, `vault.site-content.tsx`, `published-store.ts`, `local-media-db.ts`, `vault.media.tsx`, `expandable-gallery.tsx`, `UI02_HorizontalScroll.tsx`, `seo.ts`, `inventory-assets.ts`, `vault.blog.tsx`, `__root.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.$specialty.index.tsx`, `normalizeDisciplineSlug`, `vault.invoices.tsx`, `DedicatedPhotoView.tsx`, `localizedText`, `about.tsx`, `dependencies`, `locale.ts`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `vault.pages.tsx`, `api.private-content.ts`, `admin.tsx`, `api.contact.ts`, `brand-discovery.tsx`, `lucide-react`, `vault.site-content.tsx`, `vault.media.tsx`, `sitemap[.]xml.ts`, `UI02_HorizontalScroll.tsx`, `admin.blog.tsx`, `admin.index.tsx`, `admin.inventory.tsx`, `vercel-blob-content.server.ts`, `admin.invoices.tsx`, `seo.ts`, `inventory-assets.ts`, `admin.projects.tsx`, `vault.blog.tsx`, `__root.tsx`, `vault.index.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `$discipline.$specialty.index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14789915966386555 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `vercel-blob-content.server.ts` to `migrate-videos-to-vercel.mjs`, `vault.invoices.tsx`, `vault.media.tsx`, `dependencies`, `test-vault-ssr-first-render.mjs`, `package.json`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `vault.invoices.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13118279569892474 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._