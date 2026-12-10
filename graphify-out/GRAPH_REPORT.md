# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 197 files · ~247,483 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1815 nodes · 4659 edges · 68 communities (58 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b858f6e9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- migrate-videos-to-vercel.mjs
- $discipline.index.tsx
- studio-store.ts
- published-store.ts
- ProjectManagementWorkspace.tsx
- visual-identity-assets.ts
- blobCredentials
- routeTree.gen.ts
- about.tsx
- vault.media.tsx
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- locale.ts
- compilerOptions
- components.json
- buildMediaLiveDetailUrl
- test-all-routes-live.mjs
- vault.site-content.tsx
- ping
- devDependencies
- vite.config.ts
- 20261208000100_studio.sql
- contact.tsx
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- vercel-private-content.server.ts
- recover-and-compress.mjs
- taxonomy.ts
- $discipline.$specialty.index.tsx
- eslint.config.js
- package.json
- published-seo.server.ts
- grow-to-band.mjs
- start.ts
- media-sizing.ts
- scripts
- compress-images.mjs
- ref_node_fs
- react
- ref_node_assert
- 20261210000400_vault_resources.sql
- CustomDatePicker.tsx
- vault.blog.tsx
- inventory-assets.ts
- brand-discovery.tsx
- withLocale
- sitemap[.]xml.ts
- project-management-telegram.server.ts
- 20261112_vault_content.sql
- ref_node_assert
- DedicatedPhotoView.tsx
- local-media-db.ts
- vault.pages.tsx
- migrate-studio-invoices.mjs
- index.tsx
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 62 edges
2. `useLocale()` - 52 edges
3. `FileRoutesByPath` - 47 edges
4. `localizedText()` - 47 edges
5. `react` - 46 edges
6. `normalizeProjectSlug()` - 37 edges
7. `ProjectManagementInputError` - 34 edges
8. `getVaultPages()` - 33 edges
9. `currentLocale()` - 33 edges
10. `isContentReady()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `notifyProjectManagementTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts

## Import Cycles
- None detected.

## Communities (68 total, 10 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.index.tsx"
Cohesion: 0.22
Nodes (29): buildLivePhotoViewState(), resolveInventoryImage(), currentLocale(), localizedText(), isContentReady(), getDeletedProjectIds(), getStudioProjects(), getDeletedVaultPageKeys() (+21 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.14
Nodes (20): PHOTO_INVENTORY, contentStorage, isVercelContentBackend, defaultProjectToStudioItem(), extractAssetFilename(), getCanonicalProjectSlug(), getCustomPhotoAssets(), getCustomPhotoMetadata() (+12 more)

### Community 4 - "published-store.ts"
Cohesion: 0.06
Nodes (54): SIGNATURE_DATA_URL, Logo(), AdminInvoicesView(), readLocalCollection(), trashButton, PublishStatus(), loadPrivateVaultContent(), savePrivateVaultContent() (+46 more)

### Community 5 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.06
Nodes (84): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+76 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "blobCredentials"
Cohesion: 0.22
Nodes (16): @vercel/blob, blobCredentials(), notifyIndexNow(), commitSnapshot(), validateSnapshot(), requireVaultAdmin(), initializeVercelPublishedContent(), readSnapshotWithEtag() (+8 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (92): @tanstack/react-router, projectManagementHandlers, telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, Route, Route (+84 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (35): readPublishedSiteContent(), siteLocalized(), ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON (+27 more)

### Community 10 - "vault.media.tsx"
Cohesion: 0.19
Nodes (15): ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), findDuplicateImageInProject(), sameImage() (+7 more)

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
Cohesion: 0.10
Nodes (20): dependencies, jspdf@^4.2.1, lucide-react@^0.575.0, mediabunny@^1.66.6, react@^19.2.0, react-dom@^19.2.0, @supabase/supabase-js@^2.117.2, tailwind-merge@^3.5.0 (+12 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.16
Nodes (39): extFromMediaSrc(), vercelMediaPath(), getPublishedArray(), buildPhotoUrl(), normalizeDisciplineSlug(), normalizeProjectSlug(), normalizeSpecialtySlug(), slugify() (+31 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "locale.ts"
Cohesion: 0.27
Nodes (10): LanguageSwitch(), DEFAULT_LOCALE, detectedScript(), localeFromPath(), LocaleState, stripLocale(), switchLocaleUrl(), nearestEdge() (+2 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "buildMediaLiveDetailUrl"
Cohesion: 0.22
Nodes (18): looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader(), codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug() (+10 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.10
Nodes (30): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones() (+22 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0, typescript@^5.8.3 (+7 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.12
Nodes (15): @tailwindcss/vite@^4.2.1, @tanstack/react-start@^1.169.4, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite (+7 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 27 - "contact.tsx"
Cohesion: 0.33
Nodes (11): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), readSiteContent(), siteField(), BehanceIcon(), Contact() (+3 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "vercel-private-content.server.ts"
Cohesion: 0.36
Nodes (9): invoiceDatabase(), readVercelPrivateContent(), readWithEtag(), saveInvoiceArchive(), saveVercelPrivateContent(), validatePrivateData(), headers, json() (+1 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 34 - "$discipline.$specialty.index.tsx"
Cohesion: 0.13
Nodes (30): CoverTile(), CoverTileProps, NotFoundPage(), PublishedPageLoading(), LiquidWaveSpinner(), HiddenPageNotice(), HiddenPageNoticeProps, PageHeader() (+22 more)

### Community 35 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 36 - "package.json"
Cohesion: 0.15
Nodes (12): clsx@^2.1.1, html-to-image@^1.11.13, @radix-ui/react-dropdown-menu@^2.1.16, tw-animate-css@^1.3.4, name, private, sideEffects, type (+4 more)

### Community 37 - "published-seo.server.ts"
Cohesion: 0.17
Nodes (13): consumeLastCapturedError(), renderErrorPage(), isNonPublicPath(), collections, preparePublishedSeo(), RecordData, records(), fetch() (+5 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "start.ts"
Cohesion: 0.27
Nodes (9): requestLocales, withRequestLocale(), ContentSnapshot, loadRequestPublishedSnapshot(), PublishedSnapshot, requestSnapshots, withRequestPublishedSnapshot(), BlobContentSnapshot (+1 more)

### Community 40 - "media-sizing.ts"
Cohesion: 0.31
Nodes (6): processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile(), resizeCanvas(), SizedMediaResult

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 44 - "react"
Cohesion: 0.06
Nodes (48): motion@^12.42.2, motion, react, AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider() (+40 more)

### Community 45 - "ref_node_assert"
Cohesion: 0.18
Nodes (6): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs(), browser(), validateMilestones()

### Community 46 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 47 - "CustomDatePicker.tsx"
Cohesion: 0.50
Nodes (4): CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale

### Community 48 - "vault.blog.tsx"
Cohesion: 0.15
Nodes (19): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+11 more)

### Community 49 - "inventory-assets.ts"
Cohesion: 0.19
Nodes (13): coverTileImage(), DisciplinesMarquee(), DISCIPLINES, assetEntries, AssetEntry, assetModules, byFileLower, byStem (+5 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 51 - "withLocale"
Cohesion: 0.21
Nodes (21): lucide-react, BackToTop(), withLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH (+13 more)

### Community 52 - "sitemap[.]xml.ts"
Cohesion: 0.60
Nodes (4): buildEntries(), escapeXml(), Route, SitemapEntry

### Community 53 - "project-management-telegram.server.ts"
Cohesion: 0.06
Nodes (110): authorized(), headers, json(), RequestContext, csv(), Diagram, escapeHtml(), ExportFormat (+102 more)

### Community 62 - "ref_node_assert"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 64 - "DedicatedPhotoView.tsx"
Cohesion: 0.15
Nodes (21): computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoLoaderData, DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), SiblingNavTarget (+13 more)

### Community 68 - "local-media-db.ts"
Cohesion: 0.13
Nodes (24): UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, GalleryMediaItem, UI01_VerticalScrollProps, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt() (+16 more)

### Community 69 - "vault.pages.tsx"
Cohesion: 0.14
Nodes (21): UI_TYPE_LIST, PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), CloudUploadResult (+13 more)

### Community 70 - "migrate-studio-invoices.mjs"
Cohesion: 0.39
Nodes (6): @supabase/supabase-js, blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

### Community 71 - "index.tsx"
Cohesion: 0.20
Nodes (12): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth(), SITE_DESCRIPTION, SITE_TITLE_DEFAULT, SiteField (+4 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `routeTree.gen.ts` to `$discipline.index.tsx`, `published-store.ts`, `ProjectManagementWorkspace.tsx`, `blobCredentials`, `about.tsx`, `vault.media.tsx`, `dependencies`, `locale.ts`, `buildMediaLiveDetailUrl`, `vault.site-content.tsx`, `contact.tsx`, `vercel-private-content.server.ts`, `$discipline.$specialty.index.tsx`, `package.json`, `vault.blog.tsx`, `brand-discovery.tsx`, `withLocale`, `sitemap[.]xml.ts`, `project-management-telegram.server.ts`, `DedicatedPhotoView.tsx`, `local-media-db.ts`, `vault.pages.tsx`, `index.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `$discipline.index.tsx`, `published-store.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `vault.media.tsx`, `dependencies`, `locale.ts`, `buildMediaLiveDetailUrl`, `vault.site-content.tsx`, `contact.tsx`, `$discipline.$specialty.index.tsx`, `package.json`, `CustomDatePicker.tsx`, `vault.blog.tsx`, `inventory-assets.ts`, `brand-discovery.tsx`, `withLocale`, `DedicatedPhotoView.tsx`, `local-media-db.ts`, `vault.pages.tsx`, `index.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `studio-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `blobCredentials` to `migrate-videos-to-vercel.mjs`, `package.json`, `vault.pages.tsx`, `migrate-studio-invoices.mjs`, `ref_node_fs`, `dependencies`, `project-management-telegram.server.ts`, `ref_node_assert`, `vercel-private-content.server.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `published-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05578947368421053 - nodes in this community are weakly interconnected._
- **Should `ProjectManagementWorkspace.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05512308015989901 - nodes in this community are weakly interconnected._