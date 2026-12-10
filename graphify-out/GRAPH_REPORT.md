# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 188 files · ~246,675 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1797 nodes · 4547 edges · 71 communities (62 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2a70d763`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.index.tsx
- studio-store.ts
- InvoiceManager.tsx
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
- $discipline.$specialty.$project.index.tsx
- compilerOptions
- components.json
- studio.server.ts
- test-all-routes-live.mjs
- vault.site-content.tsx
- ping
- package.json
- vite.config.ts
- 20261208000100_studio.sql
- lucide-react
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- vercel-private-content.server.ts
- recover-and-compress.mjs
- published-store.ts
- brand-discovery.tsx
- package.json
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
- local-media-db.ts
- seo.ts
- ref_node_fs
- vercel-blob-content.server.ts
- about-skills.ts
- site-content.ts
- StudioWorkspace.tsx
- 20261112_vault_content.sql
- vault.tsx
- test-vault-ssr-first-render.mjs
- locale.ts
- AboutPage
- SelectedWork
- taxonomy.ts
- $discipline.$specialty.$project.index.tsx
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
- `PageNodeCardProps` --references--> `VaultPageItem`  [EXTRACTED]
  src/routes/vault.pages.tsx → src/lib/vault-store.ts
- `HiddenPageNotice()` --calls--> `useLocale()`  [EXTRACTED]
  src/components/ui-types/HiddenPageNotice.tsx → src/lib/use-locale.ts
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts
- `notifyStudioNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (71 total, 9 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.19
Nodes (29): coverTileImage(), DisciplinesMarquee(), DISCIPLINES, assetEntries, AssetEntry, assetModules, byFileLower, byStem (+21 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.11
Nodes (27): getPublishedArray(), isContentReady(), CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem(), deleteCustomPhotoAsset(), extractAssetFilename() (+19 more)

### Community 4 - "InvoiceManager.tsx"
Cohesion: 0.16
Nodes (16): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken(), PrivateVaultData, PrivateVaultSnapshot (+8 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.23
Nodes (21): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), resolveDedicatedPhotoLoader() (+13 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.03
Nodes (5): COUPLED_LOGO_PAIRS, CoupledOption, CoupledPair, MOODBOARD_GRID_IMAGES, MoodboardItem

### Community 7 - "vault.pages.tsx"
Cohesion: 0.17
Nodes (17): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeDefinition, PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs() (+9 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (74): @tanstack/react-router, telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, Route, Route, Route (+66 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (18): ABOUT_EDITORIAL_FIELDS, CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, easeOut, editableAboutIds (+10 more)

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
Nodes (24): dependencies, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, motion@^12.42.2, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0 (+16 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.16
Nodes (27): resolveKnownAssetFile(), resolveMediaTitle(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode(), cleanSegment(), computeVaultDiagnostics(), deleteVaultPage() (+19 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.15
Nodes (20): DedicatedPhotoLoaderData, UITypeCode, projectBackButtonClass, projectBackButtonMobileClass, projects, getDeletedVaultPageKeys(), VaultMediaItem, VaultPageItem (+12 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "studio.server.ts"
Cohesion: 0.09
Nodes (87): PEYDA_BASE64, csv(), escapeHtml(), ExportFormat, ExportMode, exportSignature(), permitsStudioExport(), projectReport() (+79 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.14
Nodes (19): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones() (+11 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.14
Nodes (17): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+9 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite, vite (+5 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 27 - "lucide-react"
Cohesion: 0.15
Nodes (18): lucide-react, motion, BackToTop(), ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), CustomDatePickerProps (+10 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.20
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "vercel-private-content.server.ts"
Cohesion: 0.21
Nodes (16): @supabase/supabase-js, @vercel/blob, blobCredentials(), requireVaultAdmin(), invoiceDatabase(), readVercelPrivateContent(), readWithEtag(), saveInvoiceArchive() (+8 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "published-store.ts"
Cohesion: 0.24
Nodes (18): PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, contentStorage, discardPendingContentSave(), flushContentSave(), getContentStatus() (+10 more)

### Community 34 - "brand-discovery.tsx"
Cohesion: 0.48
Nodes (5): BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 35 - "package.json"
Cohesion: 0.12
Nodes (16): react-dom@^19.2.0, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0, typescript@^5.8.3, name, private (+8 more)

### Community 36 - "cn"
Cohesion: 0.09
Nodes (30): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+22 more)

### Community 37 - "start.ts"
Cohesion: 0.27
Nodes (9): requestLocales, withRequestLocale(), ContentSnapshot, loadRequestPublishedSnapshot(), PublishedSnapshot, requestSnapshots, withRequestPublishedSnapshot(), BlobContentSnapshot (+1 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "__root.tsx"
Cohesion: 0.10
Nodes (21): @tanstack/react-query@^5.101.1, @tanstack/react-query, LanguageSwitch(), nearestEdge(), getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), SITE_NAME (+13 more)

### Community 40 - "requireVaultToken"
Cohesion: 0.22
Nodes (18): extFromMediaSrc(), ManagedMedia, managedMediaFromUrl(), vercelMediaPath(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup() (+10 more)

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
Cohesion: 0.16
Nodes (15): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI01_VerticalScroll() (+7 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.24
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 47 - "$discipline.$photoId.tsx"
Cohesion: 0.11
Nodes (24): looksLikeMediaCode(), redirectToCanonicalPath(), codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem() (+16 more)

### Community 48 - "vault.blog.tsx"
Cohesion: 0.11
Nodes (25): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+17 more)

### Community 49 - "media-sizing.ts"
Cohesion: 0.33
Nodes (10): compressVideoToStudioSpec(), computeStudioVideoDimensions(), getVideoExt(), pickRecorderMimeType(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile() (+2 more)

### Community 50 - "local-media-db.ts"
Cohesion: 0.12
Nodes (30): react, CoverTile(), CoverTileProps, GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll() (+22 more)

### Community 51 - "seo.ts"
Cohesion: 0.19
Nodes (23): currentLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, pageHead() (+15 more)

### Community 53 - "vercel-blob-content.server.ts"
Cohesion: 0.21
Nodes (16): collections, notifyIndexNow(), preparePublishedSeo(), RecordData, records(), commitSnapshot(), PUBLIC_CONTENT_KEYS, validateSnapshot() (+8 more)

### Community 54 - "about-skills.ts"
Cohesion: 0.27
Nodes (5): browser(), aboutSkills(), defaults, Skill, skillRatings

### Community 55 - "site-content.ts"
Cohesion: 0.13
Nodes (23): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth(), validateMilestones(), validateSkills(), SITE_DESCRIPTION (+15 more)

### Community 56 - "StudioWorkspace.tsx"
Cohesion: 0.06
Nodes (75): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+67 more)

### Community 59 - "vault.tsx"
Cohesion: 0.36
Nodes (5): Logo(), supabase, Route, VaultLayout(), VaultSession

### Community 60 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 61 - "locale.ts"
Cohesion: 0.14
Nodes (23): @tanstack/react-start, consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState (+15 more)

### Community 62 - "AboutPage"
Cohesion: 0.31
Nodes (10): AboutPage(), createDefaultFilters(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection(), t(), Timeline() (+2 more)

### Community 63 - "SelectedWork"
Cohesion: 0.70
Nodes (5): SelectedWork(), WorkImage(), WorkLink(), WorkMetadata(), WorkOrbit()

### Community 64 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 66 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.12
Nodes (25): DisciplineCircleMap(), ROOTS, NotFoundPage(), PublishedPageLoading(), PageHeader(), subscribeToStudioStore(), useLocale(), FLAT_FIELDS (+17 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `routeTree.gen.ts` to `InvoiceManager.tsx`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `about.tsx`, `dependencies`, `$discipline.$specialty.$project.index.tsx`, `studio.server.ts`, `vault.site-content.tsx`, `lucide-react`, `vercel-private-content.server.ts`, `brand-discovery.tsx`, `package.json`, `__root.tsx`, `requireVaultToken`, `AdaptiveThumb.tsx`, `$discipline.$photoId.tsx`, `vault.blog.tsx`, `local-media-db.ts`, `seo.ts`, `vercel-blob-content.server.ts`, `site-content.ts`, `StudioWorkspace.tsx`, `vault.tsx`, `locale.ts`, `$discipline.$specialty.$project.index.tsx`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `local-media-db.ts` to `$discipline.$specialty.index.tsx`, `InvoiceManager.tsx`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `about.tsx`, `dependencies`, `$discipline.$specialty.$project.index.tsx`, `vault.site-content.tsx`, `lucide-react`, `published-store.ts`, `brand-discovery.tsx`, `package.json`, `cn`, `__root.tsx`, `requireVaultToken`, `AdaptiveThumb.tsx`, `expandable-gallery.tsx`, `$discipline.$photoId.tsx`, `vault.blog.tsx`, `seo.ts`, `site-content.ts`, `StudioWorkspace.tsx`, `vault.tsx`, `$discipline.$specialty.$project.index.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `studio-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `vercel-private-content.server.ts` to `migrate-videos-to-vercel.mjs`, `package.json`, `migrate-studio-invoices.mjs`, `dependencies`, `vault.blog.tsx`, `ref_node_fs`, `studio.server.ts`, `vercel-blob-content.server.ts`, `test-vault-ssr-first-render.mjs`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03082549634273772 - nodes in this community are weakly interconnected._