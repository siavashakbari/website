# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 188 files · ~247,328 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1801 nodes · 4567 edges · 67 communities (58 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `40e0bf5f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.index.tsx
- studio-store.ts
- published-store.ts
- DedicatedPhotoView.tsx
- visual-identity-assets.ts
- vault.pages.tsx
- routeTree.gen.ts
- about.tsx
- webcodecs-transcoder.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- locale.ts
- compilerOptions
- components.json
- studio.server.ts
- test-all-routes-live.mjs
- vault.site-content.tsx
- ping
- package.json
- vite.config.ts
- 20261208000100_studio.sql
- react
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- api.private-content.ts
- recover-and-compress.mjs
- local-media-db.ts
- @tanstack/react-router
- saveVaultPage
- cn
- start.ts
- grow-to-band.mjs
- __root.tsx
- requireVaultToken
- scripts
- compress-images.mjs
- migrate-studio-invoices.mjs
- AdaptiveThumb.tsx
- migrate-bilingual-content.mjs
- expandable-gallery.tsx
- $discipline.$photoId.tsx
- vault.blog.tsx
- media-sizing.ts
- UI04_VideoShowcase.tsx
- seo.ts
- ref_node_fs
- vercel-blob-content.server.ts
- telegram-api.server.ts
- @tanstack/react-start
- StudioWorkspace.tsx
- 20261112_vault_content.sql
- test-vault-ssr-first-render.mjs
- published-seo.server.ts
- $discipline.index.tsx
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 57 edges
2. `useLocale()` - 54 edges
3. `localizedText()` - 49 edges
4. `react` - 47 edges
5. `FileRoutesByPath` - 44 edges
6. `normalizeProjectSlug()` - 37 edges
7. `getVaultPages()` - 36 edges
8. `isContentReady()` - 34 edges
9. `currentLocale()` - 33 edges
10. `withLocale()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/StudioWorkspace.tsx → src/lib/studio-model.ts
- `notifyStudioNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts
- `notifyStudioTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts
- `RootComponent()` --indirect_call--> `startPublishedContentSync()`  [INFERRED]
  src/routes/__root.tsx → src/lib/published-store.ts
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts

## Import Cycles
- None detected.

## Communities (67 total, 9 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.15
Nodes (33): DisciplineCircleMap(), ROOTS, coverTileImage(), DisciplinesMarquee(), DISCIPLINES, assetEntries, AssetEntry, assetModules (+25 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.07
Nodes (46): Project, contentStorage, isContentReady(), isVercelContentBackend, CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem() (+38 more)

### Community 4 - "published-store.ts"
Cohesion: 0.08
Nodes (44): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), PublishStatus(), loadPrivateVaultContent(), savePrivateVaultContent(), announceContent(), content (+36 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.11
Nodes (33): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), SiblingNavTarget (+25 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.03
Nodes (5): COUPLED_LOGO_PAIRS, CoupledOption, CoupledPair, MOODBOARD_GRID_IMAGES, MoodboardItem

### Community 7 - "vault.pages.tsx"
Cohesion: 0.11
Nodes (28): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeader(), PageHeaderProps, KeyValuePair, PairedBoxesEditor() (+20 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (67): Route, Route, Route, Route, Route, Route, Route, Route (+59 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (35): readPublishedSiteContent(), siteLocalized(), ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON (+27 more)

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
Cohesion: 0.08
Nodes (25): dependencies, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, motion@^12.42.2, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0 (+17 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.21
Nodes (20): extFromMediaSrc(), vercelMediaPath(), resolveMediaTitle(), getPublishedArray(), buildAssignedRoute(), buildDynamicMediaCode(), cleanSegment(), ensureMediaItemDynamicFields() (+12 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "locale.ts"
Cohesion: 0.17
Nodes (16): @tanstack/react-query@^5.101.1, @tanstack/react-query, CustomDatePickerProps, LanguageSwitch(), DEFAULT_LOCALE, detectedScript(), Locale, localeFromPath() (+8 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "studio.server.ts"
Cohesion: 0.07
Nodes (105): PEYDA_BASE64, csv(), escapeHtml(), ExportFormat, ExportMode, exportSignature(), flowReport(), permitsStudioExport() (+97 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.09
Nodes (33): browser(), AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone (+25 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.09
Nodes (33): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+25 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.15
Nodes (11): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, @tailwindcss/vite, vite, vite-tsconfig-paths, @vitejs/plugin-react (+3 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 27 - "react"
Cohesion: 0.13
Nodes (27): lucide-react, motion, react, BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth() (+19 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.20
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "api.private-content.ts"
Cohesion: 0.67
Nodes (3): headers, json(), Route

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "local-media-db.ts"
Cohesion: 0.26
Nodes (12): deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl(), listMediaBlobKeys(), objectUrlCache, openBlobDb(), resolveImmediateMediaSrc() (+4 more)

### Community 34 - "@tanstack/react-router"
Cohesion: 0.16
Nodes (18): @tanstack/react-router, CoverTile(), CoverTileProps, NotFoundPage(), InteractiveHoverButton, InteractiveHoverButtonProps, HiddenPageNotice(), HiddenPageNoticeProps (+10 more)

### Community 35 - "saveVaultPage"
Cohesion: 0.31
Nodes (10): addDeletedKeys(), computeVaultDiagnostics(), deleteVaultPage(), getDeletedVaultMediaKeys(), normalizeRouteStr(), readDeletedKeySet(), removeDeletedKeys(), saveVaultPage() (+2 more)

### Community 36 - "cn"
Cohesion: 0.10
Nodes (28): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+20 more)

### Community 37 - "start.ts"
Cohesion: 0.23
Nodes (10): ContentSnapshot, loadRequestPublishedSnapshot(), PublishedSnapshot, requestSnapshots, withRequestPublishedSnapshot(), BlobContentSnapshot, Register, errorMiddleware (+2 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "__root.tsx"
Cohesion: 0.14
Nodes (14): Logo(), seedPublishedContent(), CloseIcon(), ErrorComponent(), Header(), HoverFooter, isDisciplinePath(), MenuIcon() (+6 more)

### Community 40 - "requireVaultToken"
Cohesion: 0.28
Nodes (14): ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), waitForPublishedContentSave(), getAvailable4DigitCode() (+6 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "migrate-studio-invoices.mjs"
Cohesion: 0.48
Nodes (5): blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

### Community 44 - "AdaptiveThumb.tsx"
Cohesion: 0.17
Nodes (16): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI01_VerticalScroll() (+8 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.26
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 47 - "$discipline.$photoId.tsx"
Cohesion: 0.10
Nodes (21): DedicatedPhotoLoaderData, codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), PHOTO_INVENTORY (+13 more)

### Community 48 - "vault.blog.tsx"
Cohesion: 0.13
Nodes (21): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+13 more)

### Community 49 - "media-sizing.ts"
Cohesion: 0.33
Nodes (10): compressVideoToStudioSpec(), computeStudioVideoDimensions(), getVideoExt(), pickRecorderMimeType(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile() (+2 more)

### Community 50 - "UI04_VideoShowcase.tsx"
Cohesion: 0.26
Nodes (12): GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps, UI04_VideoShowcase(), UI04_VideoShowcaseProps (+4 more)

### Community 51 - "seo.ts"
Cohesion: 0.16
Nodes (29): BackToTop(), currentLocale(), withLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH (+21 more)

### Community 53 - "vercel-blob-content.server.ts"
Cohesion: 0.19
Nodes (19): @supabase/supabase-js, @vercel/blob, blobCredentials(), notifyIndexNow(), commitSnapshot(), PUBLIC_CONTENT_KEYS, validateSnapshot(), SITE_CONTENT_KEY (+11 more)

### Community 54 - "telegram-api.server.ts"
Cohesion: 0.39
Nodes (6): telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 55 - "@tanstack/react-start"
Cohesion: 0.50
Nodes (3): @tanstack/react-start@^1.169.4, @tanstack/react-start, Route

### Community 56 - "StudioWorkspace.tsx"
Cohesion: 0.08
Nodes (62): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+54 more)

### Community 60 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 61 - "published-seo.server.ts"
Cohesion: 0.18
Nodes (12): consumeLastCapturedError(), renderErrorPage(), isNonPublicPath(), collections, preparePublishedSeo(), RecordData, records(), fetch() (+4 more)

### Community 66 - "$discipline.index.tsx"
Cohesion: 0.22
Nodes (16): looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader(), buildMediaLiveDetailUrl(), getDeletedVaultPageKeys(), getMediaByCode(), computeClientDisciplineState(), computeInitialDisciplineState() (+8 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `$discipline.$specialty.index.tsx`, `published-store.ts`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `about.tsx`, `dependencies`, `locale.ts`, `vault.site-content.tsx`, `package.json`, `local-media-db.ts`, `@tanstack/react-router`, `cn`, `__root.tsx`, `requireVaultToken`, `AdaptiveThumb.tsx`, `expandable-gallery.tsx`, `vault.blog.tsx`, `UI04_VideoShowcase.tsx`, `seo.ts`, `StudioWorkspace.tsx`, `$discipline.index.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.$specialty.index.tsx`, `published-store.ts`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `routeTree.gen.ts`, `about.tsx`, `dependencies`, `locale.ts`, `studio.server.ts`, `vault.site-content.tsx`, `package.json`, `react`, `api.private-content.ts`, `__root.tsx`, `requireVaultToken`, `AdaptiveThumb.tsx`, `vault.blog.tsx`, `UI04_VideoShowcase.tsx`, `seo.ts`, `vercel-blob-content.server.ts`, `telegram-api.server.ts`, `@tanstack/react-start`, `StudioWorkspace.tsx`, `$discipline.index.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `studio-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07358156028368794 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `vercel-blob-content.server.ts` to `migrate-videos-to-vercel.mjs`, `published-store.ts`, `vault.pages.tsx`, `migrate-studio-invoices.mjs`, `dependencies`, `ref_node_fs`, `studio.server.ts`, `package.json`, `test-vault-ssr-first-render.mjs`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `published-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07864488808227466 - nodes in this community are weakly interconnected._
- **Should `DedicatedPhotoView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11382113821138211 - nodes in this community are weakly interconnected._