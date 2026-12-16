# Graph Report - Creative Showcase Studio  (2026-12-16)

## Corpus Check
- 221 files · ~254,151 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1965 nodes · 5152 edges · 74 communities (62 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `62125d7f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- site-content.ts
- 20261208000100_studio.sql
- sitemap[.]xml.ts
- vault.pages.tsx
- seo.ts
- visual-identity-assets.ts
- studio-store.ts
- routeTree.gen.ts
- about.tsx
- uploadToCloudStorage
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- @tanstack/react-router
- audit-cross-system.mjs
- ref_node_assert
- compilerOptions
- components.json
- ui-types/index.ts
- test-all-routes-live.mjs
- delivery-store.server.ts
- ping
- photo-inventory.ts
- package.json
- ProjectManagementWorkspace.tsx
- lucide-react
- eslint.config.js
- extract-dominant-colors.mjs
- disciplines.ts
- local-media-db.ts
- recover-and-compress.mjs
- inventory-assets.ts
- studio-store.ts
- migrate-bilingual-content.mjs
- 20261210000400_vault_resources.sql
- vault.media.tsx
- grow-to-band.mjs
- InvoiceManager.tsx
- deploy.sh
- scripts
- published-store.ts
- start.ts
- cn
- compress-images.mjs
- 20261112_vault_content.sql
- ArrangeMedia
- vite.config.ts
- brand-discovery.tsx
- vault.blog.tsx
- @aws-sdk/lib-storage
- project-management.server.ts
- 20261208000300_studio_invoice_archive.sql
- BinaryBannerCanvas.tsx
- mediabunny
- ref_node_assert
- check-published-connectivity.mjs
- @supabase/postgrest-js
- UI04_VideoShowcase.tsx
- $discipline.$specialty.index.tsx
- AdaptiveThumb.tsx
- eslint.config.js
- __root.tsx
- DedicatedPhotoView.tsx
- published-seo.server.ts
- vault-store.ts
- optimize-for-web.mjs

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 68 edges
2. `useLocale()` - 56 edges
3. `FileRoutesByPath` - 54 edges
4. `localizedText()` - 53 edges
5. `react` - 51 edges
6. `normalizeProjectSlug()` - 36 edges
7. `withLocale()` - 36 edges
8. `currentLocale()` - 35 edges
9. `isContentReady()` - 35 edges
10. `ProjectManagementInputError` - 34 edges

## Surprising Connections (you probably didn't know these)
- `send()` --calls--> `save()`  [EXTRACTED]
  scripts/test-assets-delivery.mjs → src/lib/delivery-store.server.ts
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `notifyProjectManagementTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `receiveProjectManagementTelegram()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (74 total, 12 thin omitted)

### Community 1 - "site-content.ts"
Cohesion: 0.12
Nodes (27): AboutMilestonesEditor(), getAboutEditorialSeedFields(), aboutMilestones(), categories, legacy, Milestone, sortMilestones(), validateMilestones() (+19 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "sitemap[.]xml.ts"
Cohesion: 0.18
Nodes (21): CustomDatePickerProps, dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, Locale, publicAssetUrl() (+13 more)

### Community 4 - "vault.pages.tsx"
Cohesion: 0.21
Nodes (17): ArrangeTile, Item, Thumbnail, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), VaultVideoPreview() (+9 more)

### Community 5 - "seo.ts"
Cohesion: 0.16
Nodes (23): BackToTop(), BlogCover(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH (+15 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.03
Nodes (5): COUPLED_LOGO_PAIRS, CoupledOption, CoupledPair, MOODBOARD_GRID_IMAGES, MoodboardItem

### Community 7 - "studio-store.ts"
Cohesion: 0.19
Nodes (17): projects, isContentReady(), defaultProjectToStudioItem(), extractAssetFilename(), getCanonicalProjectSlug(), getCustomPhotoAssets(), getCustomPhotoMetadata(), getDeletedProjectIds() (+9 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (86): projectManagementHandlers, Route, Route, Route, Route, Route, Route, Route (+78 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (36): ABOUT_EDITORIAL_FIELDS, CATEGORY, CATEGORY_FILTERS, createDefaultFilters(), editableAboutIds, FILTER_OPTIONS, FilterKey, Localized (+28 more)

### Community 10 - "uploadToCloudStorage"
Cohesion: 0.18
Nodes (11): uploadBlogMedia(), CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), processImageFile(), ProcessMediaOptions, processMediaUpload() (+3 more)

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
Nodes (24): dependencies, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, motion@^12.42.2, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 15 - "@tanstack/react-router"
Cohesion: 0.18
Nodes (18): @tanstack/react-router, CoverTile(), CoverTileProps, coverSources(), coverTileImage(), DisciplinesMarquee(), previews, LanguageSwitch() (+10 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.12
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "ref_node_assert"
Cohesion: 0.13
Nodes (5): a, b, c, browser(), moveGalleryItem()

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "ui-types/index.ts"
Cohesion: 0.16
Nodes (14): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeader(), PageHeaderProps, KeyValuePair, VaultMediaItem (+6 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.15
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "delivery-store.server.ts"
Cohesion: 0.06
Nodes (56): logo, send(), adminEndpoint, Brand, Card, Format, handleDelivery(), page() (+48 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "photo-inventory.ts"
Cohesion: 0.13
Nodes (24): codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), PHOTO_INVENTORY, PhotoInventoryItem (+16 more)

### Community 25 - "package.json"
Cohesion: 0.13
Nodes (14): @aws-sdk/client-s3@^3.1190.0, clsx@^2.1.1, @supabase/supabase-js@^2.117.2, tailwind-merge@^3.5.0, vite-tsconfig-paths@^6.0.2, name, private, sideEffects (+6 more)

### Community 26 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.06
Nodes (78): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+70 more)

### Community 27 - "lucide-react"
Cohesion: 0.21
Nodes (17): lucide-react, motion, ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), MONTH_NAMES, WEEK_DAYS (+9 more)

### Community 28 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "local-media-db.ts"
Cohesion: 0.30
Nodes (10): deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl(), objectUrlCache, openBlobDb(), resolveImmediateMediaSrc(), findDuplicateImageInProject() (+2 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile()

### Community 34 - "studio-store.ts"
Cohesion: 0.17
Nodes (29): buildLivePhotoViewState(), computeClientPhotoState(), formatSlugLabel(), resolveDedicatedPhotoLoader(), SiblingNavTarget, synthesizePhotoFromVault(), getMergedPhotoInventory(), getPhotoItemBySlugOrCode() (+21 more)

### Community 35 - "migrate-bilingual-content.mjs"
Cohesion: 0.57
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "vault.media.tsx"
Cohesion: 0.16
Nodes (25): echoPrimePoster(), extFromMediaSrc(), ManagedMedia, managedMediaFromUrl(), managedMediaPath(), pending(), queueMediaCleanup(), retryPendingMediaCleanup() (+17 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "InvoiceManager.tsx"
Cohesion: 0.14
Nodes (20): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), PrivateVaultData, PrivateVaultSnapshot, saveInvoiceArchive(), validatePrivateData(), loadPrivateVaultContent() (+12 more)

### Community 40 - "deploy.sh"
Cohesion: 0.73
Nodes (5): activate(), as_builder(), probe(), deploy.sh script, tip()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "published-store.ts"
Cohesion: 0.12
Nodes (32): PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, contentStorage, commitSnapshot(), PUBLIC_CONTENT_KEYS, validateSnapshot() (+24 more)

### Community 43 - "start.ts"
Cohesion: 0.12
Nodes (28): @tanstack/react-start, consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState (+20 more)

### Community 44 - "cn"
Cohesion: 0.09
Nodes (31): react, HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem, DropdownMenuContent (+23 more)

### Community 45 - "compress-images.mjs"
Cohesion: 0.33
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 47 - "ArrangeMedia"
Cohesion: 0.52
Nodes (7): ArrangeMedia(), cleanup(), drag(), drop(), highlight(), paint(), save()

### Community 49 - "vite.config.ts"
Cohesion: 0.33
Nodes (3): projectRoot, WATCH_ROOT_FILES, WATCH_TOP

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.31
Nodes (6): PEYDA_BASE64, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 51 - "vault.blog.tsx"
Cohesion: 0.12
Nodes (21): AboutSkillsEditor(), BlogBlocksEditor(), Props, VaultDeleteButton(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory (+13 more)

### Community 53 - "project-management.server.ts"
Cohesion: 0.05
Nodes (126): studioDatabase(), readInvoiceArchive(), authorized(), headers, json(), RequestContext, csv(), Diagram (+118 more)

### Community 59 - "BinaryBannerCanvas.tsx"
Cohesion: 0.36
Nodes (6): BinaryBannerCanvas(), Cell, digitAtlas(), drawShape(), GRID_SHADES, smooth()

### Community 62 - "ref_node_assert"
Cohesion: 0.20
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "check-published-connectivity.mjs"
Cohesion: 0.18
Nodes (8): codes, { content, revision }, hidden, locations, media, pages, routes, sitemap

### Community 65 - "UI04_VideoShowcase.tsx"
Cohesion: 0.21
Nodes (12): MediaUsageLink(), UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard, VideoShowcaseItem, formatTime(), VideoPlayer(), VideoPlayerProps (+4 more)

### Community 67 - "$discipline.$specialty.index.tsx"
Cohesion: 0.16
Nodes (30): resolveInventoryImage(), currentLocale(), localizedText(), getDeletedVaultPageKeys(), getGalleryMediaForRoute(), getPageByRoute(), isRouteOrAncestorHidden(), vaultPagesSnapshot (+22 more)

### Community 69 - "AdaptiveThumb.tsx"
Cohesion: 0.13
Nodes (22): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), GalleryMediaItem (+14 more)

### Community 73 - "eslint.config.js"
Cohesion: 0.10
Nodes (21): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, nitro@3.0.260603-beta, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0 (+13 more)

### Community 79 - "__root.tsx"
Cohesion: 0.11
Nodes (18): Logo(), DISCIPLINES, SITE_DESCRIPTION, SITE_TITLE_DEFAULT, appearanceSettings, CloseIcon(), computeVisibleNavItems(), ErrorComponent() (+10 more)

### Community 80 - "DedicatedPhotoView.tsx"
Cohesion: 0.15
Nodes (25): DedicatedPhotoView(), NotFoundPage(), PublishedPageLoading(), HiddenPageNotice(), projectBackButtonClass, projectBackButtonMobileClass, trackCommissionInquiryFromAsset(), trackCreditClick() (+17 more)

### Community 84 - "published-seo.server.ts"
Cohesion: 0.21
Nodes (14): BlobContentSnapshot, readPublishedContent(), savePublishedContent(), collections, notifyIndexNow(), preparePublishedSeo(), RecordData, records() (+6 more)

### Community 86 - "vault-store.ts"
Cohesion: 0.20
Nodes (22): applyGalleryOrder(), galleryKey(), getPublishedArray(), notifyStudioStoreUpdated(), addDeletedKeys(), deleteVaultPage(), filenameKeyFromSrc(), galleryForEditor() (+14 more)

### Community 88 - "optimize-for-web.mjs"
Cohesion: 0.25
Nodes (4): EXTS, files, ROOT, walk()

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `site-content.ts`, `sitemap[.]xml.ts`, `vault.pages.tsx`, `seo.ts`, `routeTree.gen.ts`, `about.tsx`, `dependencies`, `delivery-store.server.ts`, `photo-inventory.ts`, `package.json`, `ProjectManagementWorkspace.tsx`, `lucide-react`, `studio-store.ts`, `vault.media.tsx`, `InvoiceManager.tsx`, `published-store.ts`, `start.ts`, `brand-discovery.tsx`, `vault.blog.tsx`, `project-management.server.ts`, `$discipline.$specialty.index.tsx`, `AdaptiveThumb.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`, `published-seo.server.ts`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `site-content.ts`, `vault.pages.tsx`, `seo.ts`, `about.tsx`, `dependencies`, `@tanstack/react-router`, `delivery-store.server.ts`, `photo-inventory.ts`, `package.json`, `ProjectManagementWorkspace.tsx`, `lucide-react`, `local-media-db.ts`, `vault.media.tsx`, `InvoiceManager.tsx`, `published-store.ts`, `brand-discovery.tsx`, `vault.blog.tsx`, `BinaryBannerCanvas.tsx`, `UI04_VideoShowcase.tsx`, `$discipline.$specialty.index.tsx`, `AdaptiveThumb.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `site-content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11942959001782531 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `UI04_VideoShowcase.tsx`, `sitemap[.]xml.ts`, `vault.pages.tsx`, `seo.ts`, `vault.media.tsx`, `InvoiceManager.tsx`, `about.tsx`, `published-store.ts`, `cn`, `dependencies`, `@tanstack/react-router`, `DedicatedPhotoView.tsx`, `__root.tsx`, `brand-discovery.tsx`, `vault.blog.tsx`, `delivery-store.server.ts`, `package.json`, `ProjectManagementWorkspace.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._