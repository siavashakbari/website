# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 186 files · ~243,543 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: .ttf 9, (none) 5, .woff2 3)

## Summary
- 1774 nodes · 4450 edges · 69 communities (61 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 45 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `db922b21`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.index.tsx
- studio-store.ts
- $discipline.$specialty.$project.index.tsx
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
- studio-model.ts
- compilerOptions
- components.json
- studio-export.server.ts
- test-all-routes-live.mjs
- vault.site-content.tsx
- ping
- package.json
- vite.config.ts
- 20261208000100_studio.sql
- contact.tsx
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- studio-telegram.server.ts
- recover-and-compress.mjs
- telegram-api.server.ts
- brand-discovery.tsx
- FileRoutesByPath
- cn
- BinaryBannerCanvas.tsx
- grow-to-band.mjs
- __root.tsx
- vault.media.tsx
- scripts
- compress-images.mjs
- migrate-studio-invoices.mjs
- AdaptiveThumb.tsx
- migrate-bilingual-content.mjs
- blobCredentials
- photo-inventory.ts
- vault.blog.tsx
- studio.server.ts
- local-media-db.ts
- seo.ts
- vercel-private-content.server.ts
- locale.ts
- inventory-assets.ts
- about-skills.ts
- StudioWorkspace.tsx
- 20261112_vault_content.sql
- about-milestones.ts
- test-vault-ssr-first-render.mjs
- $discipline.$specialty.index.tsx
- taxonomy.ts
- @tanstack/react-router
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 55 edges
2. `useLocale()` - 54 edges
3. `localizedText()` - 49 edges
4. `react` - 46 edges
5. `FileRoutesByPath` - 44 edges
6. `normalizeProjectSlug()` - 37 edges
7. `getVaultPages()` - 36 edges
8. `isContentReady()` - 34 edges
9. `currentLocale()` - 33 edges
10. `withLocale()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `projectReport()` --indirect_call--> `openTask()`  [INFERRED]
  src/lib/studio-export.server.ts → src/lib/studio-model.ts
- `notifyStudioTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts
- `telegramCommand()` --indirect_call--> `openTask()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/lib/studio-model.ts
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/StudioWorkspace.tsx → src/lib/studio-model.ts

## Import Cycles
- None detected.

## Communities (69 total, 8 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.12
Nodes (25): looksLikeMediaCode(), redirectToCanonicalPath(), NotFoundPage(), getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), projects, SiteField (+17 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.11
Nodes (24): Project, getPublishedArray(), isVercelContentBackend, CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem(), extractAssetFilename() (+16 more)

### Community 4 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.18
Nodes (14): DedicatedPhotoLoaderData, projectBackButtonClass, projectBackButtonMobileClass, isContentReady(), getCustomPhotoMetadata(), getCustomTaxonomy(), FLAT_FIELDS, VaultMediaItem (+6 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.22
Nodes (26): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), resolveDedicatedPhotoLoader() (+18 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "vault.pages.tsx"
Cohesion: 0.11
Nodes (28): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps (+20 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (55): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+47 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (36): aboutMilestones(), readPublishedSiteContent(), siteLocalized(), ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS (+28 more)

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
Nodes (26): dependencies, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0 (+18 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.22
Nodes (19): addDeletedKeys(), cleanSegment(), computeVaultDiagnostics(), deleteVaultMedia(), deleteVaultPage(), getDeletedVaultCounts(), getDeletedVaultMediaKeys(), getDeletedVaultPageKeys() (+11 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "studio-model.ts"
Cohesion: 0.09
Nodes (24): Item, projectItems(), cents(), Client, decimal(), Entry, financeTotals(), FlowNode (+16 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "studio-export.server.ts"
Cohesion: 0.15
Nodes (26): csv(), escapeHtml(), ExportFormat, ExportMode, exportSignature(), permitsStudioExport(), projectReport(), Section (+18 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.14
Nodes (14): browser(), AboutMilestonesEditor(), AboutSkillsEditor(), sortMilestones(), aboutSkills(), appearanceSettings, publishSiteContent(), SitePageId (+6 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.09
Nodes (33): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+25 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, @tanstack/react-start@^1.169.4, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, nitro, @tailwindcss/vite, @tanstack/react-start (+5 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 27 - "contact.tsx"
Cohesion: 0.18
Nodes (20): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale (+12 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.20
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "studio-telegram.server.ts"
Cohesion: 0.18
Nodes (26): activeProject(), localDay(), nextWeekday(), getSettings(), projectTasks(), result(), studioDb(), Table (+18 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "telegram-api.server.ts"
Cohesion: 0.36
Nodes (7): sendTelegram(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 34 - "brand-discovery.tsx"
Cohesion: 0.24
Nodes (9): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl() (+1 more)

### Community 35 - "FileRoutesByPath"
Cohesion: 0.09
Nodes (20): @tanstack/react-router, Route, Route, Route, Route, Route, Route, Route (+12 more)

### Community 36 - "cn"
Cohesion: 0.07
Nodes (39): motion@^12.42.2, motion, HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem (+31 more)

### Community 37 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "__root.tsx"
Cohesion: 0.06
Nodes (53): SIGNATURE_DATA_URL, Logo(), PublishedPageLoading(), LiquidWaveSpinner(), AdminInvoicesView(), readLocalCollection(), PublishStatus(), loadPrivateVaultContent() (+45 more)

### Community 40 - "vault.media.tsx"
Cohesion: 0.23
Nodes (20): extFromMediaSrc(), ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), resolveMediaTitle() (+12 more)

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
Cohesion: 0.12
Nodes (22): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), GalleryMediaItem (+14 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.73
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "blobCredentials"
Cohesion: 0.24
Nodes (16): @supabase/supabase-js, @vercel/blob, blobCredentials(), notifyIndexNow(), validateSnapshot(), requireVaultAdmin(), initializeVercelPublishedContent(), readSnapshotWithEtag() (+8 more)

### Community 47 - "photo-inventory.ts"
Cohesion: 0.12
Nodes (18): codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap, stemMap (+10 more)

### Community 48 - "vault.blog.tsx"
Cohesion: 0.09
Nodes (31): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+23 more)

### Community 49 - "studio.server.ts"
Cohesion: 0.40
Nodes (18): InvoiceLink, save(), selections, stagePayment(), studioWrite(), taskMutation(), validatePayment(), amount() (+10 more)

### Community 50 - "local-media-db.ts"
Cohesion: 0.28
Nodes (11): deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl(), listMediaBlobKeys(), objectUrlCache, openBlobDb(), resolveImmediateMediaSrc() (+3 more)

### Community 51 - "seo.ts"
Cohesion: 0.21
Nodes (22): lucide-react, BackToTop(), currentLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH (+14 more)

### Community 52 - "vercel-private-content.server.ts"
Cohesion: 0.35
Nodes (11): invoiceDatabase(), PrivateVaultSnapshot, readInvoiceArchive(), readVercelPrivateContent(), readWithEtag(), saveInvoiceArchive(), saveVercelPrivateContent(), validatePrivateData() (+3 more)

### Community 53 - "locale.ts"
Cohesion: 0.09
Nodes (34): consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState, requestLocales (+26 more)

### Community 54 - "inventory-assets.ts"
Cohesion: 0.20
Nodes (11): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile(), vercelMediaPath() (+3 more)

### Community 55 - "about-skills.ts"
Cohesion: 0.16
Nodes (15): defaults, Skill, skillRatings, validateSkills(), contentStorage, SITE_DESCRIPTION, SITE_TITLE_DEFAULT, isLocalized() (+7 more)

### Community 56 - "StudioWorkspace.tsx"
Cohesion: 0.11
Nodes (43): ProjectFlow(), button, control, Editor(), Field(), FieldProps, Option, primary (+35 more)

### Community 59 - "about-milestones.ts"
Cohesion: 0.31
Nodes (5): categories, CategoryKey, legacy, Milestone, validateMilestones()

### Community 60 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.12
Nodes (10): [mode, directory], types, blog, blogs, media, pages, photo, project (+2 more)

### Community 61 - "$discipline.$specialty.index.tsx"
Cohesion: 0.28
Nodes (20): resolveInventoryImage(), localizedText(), getDeletedProjectIds(), buildMediaLiveDetailUrl(), getGalleryMediaForRoute(), getVaultPages(), isRouteOrAncestorHidden(), readPortfolioWork() (+12 more)

### Community 64 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 66 - "@tanstack/react-router"
Cohesion: 0.13
Nodes (25): react, CoverTile(), CoverTileProps, DisciplineCircleMap(), ROOTS, coverTileImage(), DisciplinesMarquee(), LanguageSwitch() (+17 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `FileRoutesByPath` to `$discipline.$specialty.index.tsx`, `$discipline.$specialty.$project.index.tsx`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `about.tsx`, `dependencies`, `studio-export.server.ts`, `vault.site-content.tsx`, `package.json`, `contact.tsx`, `studio-telegram.server.ts`, `telegram-api.server.ts`, `brand-discovery.tsx`, `__root.tsx`, `vault.media.tsx`, `AdaptiveThumb.tsx`, `blobCredentials`, `vault.blog.tsx`, `studio.server.ts`, `seo.ts`, `vercel-private-content.server.ts`, `locale.ts`, `StudioWorkspace.tsx`, `$discipline.$specialty.index.tsx`, `@tanstack/react-router`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `react` connect `@tanstack/react-router` to `$discipline.$specialty.index.tsx`, `$discipline.$specialty.$project.index.tsx`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `about.tsx`, `dependencies`, `studio-model.ts`, `vault.site-content.tsx`, `package.json`, `contact.tsx`, `brand-discovery.tsx`, `cn`, `BinaryBannerCanvas.tsx`, `__root.tsx`, `vault.media.tsx`, `AdaptiveThumb.tsx`, `vault.blog.tsx`, `local-media-db.ts`, `seo.ts`, `StudioWorkspace.tsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `$discipline.$specialty.index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12299465240641712 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `blobCredentials` to `migrate-videos-to-vercel.mjs`, `vault.pages.tsx`, `migrate-studio-invoices.mjs`, `dependencies`, `studio.server.ts`, `vercel-private-content.server.ts`, `package.json`, `test-vault-ssr-first-render.mjs`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `studio-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10666666666666667 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._