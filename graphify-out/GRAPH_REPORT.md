# Graph Report - Creative Showcase Studio  (2026-12-15)

## Corpus Check
- 210 files · ~249,647 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1863 nodes · 4909 edges · 72 communities (61 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 52 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c8584ed2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- lucide-react
- 20261208000100_studio.sql
- media-sizing.ts
- site-content.ts
- requireVaultAdmin
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- inventory-assets.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- package.json
- UI04_VideoShowcase.tsx
- audit-cross-system.mjs
- @tanstack/react-router
- compilerOptions
- components.json
- __root.tsx
- test-all-routes-live.mjs
- site-content.ts
- ping
- devDependencies
- vite.config.ts
- vault.pages.tsx
- localizedText
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- api.project-management.ts
- recover-and-compress.mjs
- published-store.ts
- api.blob-media.ts
- start.ts
- 20261210000400_vault_resources.sql
- @tanstack/react-router
- grow-to-band.mjs
- InvoiceManager.tsx
- deploy.sh
- scripts
- compress-images.mjs
- inventory-assets.ts
- cn
- migrate-bilingual-content.mjs
- 20261112_vault_content.sql
- vault.media.tsx
- $discipline.$specialty.$project.index.tsx
- brand-discovery.tsx
- DedicatedPhotoView.tsx
- project-management.server.ts
- 20261208000300_studio_invoice_archive.sql
- index.tsx
- expandable-gallery.tsx
- ref_node_assert
- check-published-connectivity.mjs
- DedicatedPhotoView
- local-media-db.ts
- LogoHoverEffect.tsx
- api.contact.ts
- vault.tsx
- test-published-sync.mjs
- eslint.config.js
- vault-store.ts

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 65 edges
2. `useLocale()` - 56 edges
3. `localizedText()` - 53 edges
4. `FileRoutesByPath` - 50 edges
5. `react` - 48 edges
6. `normalizeProjectSlug()` - 37 edges
7. `withLocale()` - 36 edges
8. `currentLocale()` - 35 edges
9. `ProjectManagementInputError` - 34 edges
10. `isContentReady()` - 34 edges

## Surprising Connections (you probably didn't know these)
- `CustomDatePickerProps` --references--> `Locale`  [EXTRACTED]
  src/components/CustomDatePicker.tsx → src/lib/locale.ts
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `notifyProjectManagementTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (72 total, 11 thin omitted)

### Community 1 - "lucide-react"
Cohesion: 0.13
Nodes (22): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+14 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "media-sizing.ts"
Cohesion: 0.31
Nodes (5): processImageFile(), ProcessMediaOptions, processVideoFile(), resizeCanvas(), SizedMediaResult

### Community 4 - "site-content.ts"
Cohesion: 0.16
Nodes (16): validateMilestones(), defaults, Skill, skillRatings, validateSkills(), contentStorage, appearanceSettings, isLocalized() (+8 more)

### Community 5 - "requireVaultAdmin"
Cohesion: 0.20
Nodes (11): saveInvoiceArchive(), validatePrivateData(), client, deleteObjects(), uploadMedia(), requireVaultAdmin(), Route, Route (+3 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.07
Nodes (69): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+61 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (66): Route, Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute (+58 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (35): ABOUT_EDITORIAL_FIELDS, CATEGORY, CATEGORY_FILTERS, createDefaultFilters(), editableAboutIds, FILTER_OPTIONS, FilterKey, Localized (+27 more)

### Community 10 - "inventory-assets.ts"
Cohesion: 0.16
Nodes (17): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), coverTileImage() (+9 more)

### Community 11 - "generate-sitemap.mjs"
Cohesion: 0.10
Nodes (23): allEntries, assetPages, blogMatches, blogPages, blogPostsFile, buildDynamicCode(), cleanSegment(), escapeXml() (+15 more)

### Community 12 - "test-all-vault-connectivity.mjs"
Cohesion: 0.09
Nodes (23): cleanSegment(), codeSet, __dirname, endMatch, errors, fieldOptionsSet, __filename, invContent (+15 more)

### Community 13 - "generate-architecture-map.mjs"
Cohesion: 0.11
Nodes (22): arrayStr, buildDynamicCode(), cleanSegment(), __dirname, endMatch, extFromSrc(), __filename, initPagesMatch (+14 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (38): dependencies, @aws-sdk/client-s3@^3.1190.0, @aws-sdk/lib-storage@^3.1190.0, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, mediabunny@^1.66.6 (+30 more)

### Community 15 - "UI04_VideoShowcase.tsx"
Cohesion: 0.18
Nodes (13): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeDefinition, GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScrollProps (+5 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.12
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "@tanstack/react-router"
Cohesion: 0.24
Nodes (10): @tanstack/react-router, CoverTile(), CoverTileProps, LanguageSwitch(), HiddenPageNoticeProps, EqualCardItem, UI03_EqualCardsGridProps, switchLocaleUrl() (+2 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "__root.tsx"
Cohesion: 0.12
Nodes (16): Logo(), getPublishedHydrationSnapshot(), seedPublishedContent(), CloseIcon(), ErrorComponent(), Header(), HoverFooter, isDisciplinePath() (+8 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.15
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "site-content.ts"
Cohesion: 0.17
Nodes (16): AboutMilestonesEditor(), AboutSkillsEditor(), getAboutEditorialSeedFields(), aboutMilestones(), categories, CategoryKey, legacy, Milestone (+8 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0, typescript@^5.8.3 (+7 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.12
Nodes (15): @tailwindcss/vite@^4.2.1, @tanstack/react-start@^1.169.4, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite (+7 more)

### Community 26 - "vault.pages.tsx"
Cohesion: 0.21
Nodes (16): PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), Props, VaultDeleteButton() (+8 more)

### Community 27 - "localizedText"
Cohesion: 0.17
Nodes (21): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, SITE_TITLE_DEFAULT (+13 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.17
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.18
Nodes (4): DisciplineCard, DISCIPLINES, Discipline, echoPrimeVideos

### Community 31 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "published-store.ts"
Cohesion: 0.20
Nodes (21): PublishedPageLoading(), LiquidWaveSpinner(), LiquidWaveSpinnerProps, sizeClasses, PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT (+13 more)

### Community 34 - "api.blob-media.ts"
Cohesion: 0.70
Nodes (3): readObject(), videoReadRange(), Route

### Community 35 - "start.ts"
Cohesion: 0.06
Nodes (76): react, BackToTop(), BlogCover(), consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath() (+68 more)

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "@tanstack/react-router"
Cohesion: 0.07
Nodes (15): Route, Route, Route, Route, Route, Route, Route, Route (+7 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "InvoiceManager.tsx"
Cohesion: 0.18
Nodes (15): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), PrivateVaultData, PrivateVaultSnapshot, loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken() (+7 more)

### Community 40 - "deploy.sh"
Cohesion: 0.73
Nodes (5): activate(), as_builder(), probe(), deploy.sh script, tip()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile()

### Community 44 - "cn"
Cohesion: 0.19
Nodes (15): DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent (+7 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.57
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 47 - "vault.media.tsx"
Cohesion: 0.27
Nodes (13): CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), managedMediaFromUrl(), waitForPublishedContentSave(), getAvailable4DigitCode(), getDeletedVaultCounts() (+5 more)

### Community 49 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.06
Nodes (130): DisciplinesMarquee(), NotFoundPage(), HiddenPageNotice(), UITypeCode, PageHeader(), UI01_VerticalScroll(), UI02_HorizontalScroll(), UI03_EqualCardsGrid() (+122 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 52 - "DedicatedPhotoView.tsx"
Cohesion: 0.28
Nodes (11): lucide-react, dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, MediaUsageLink(), projectBackButtonClass (+3 more)

### Community 53 - "project-management.server.ts"
Cohesion: 0.05
Nodes (130): studioDatabase(), readInvoiceArchive(), authorized(), headers, json(), RequestContext, csv(), Diagram (+122 more)

### Community 59 - "index.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 61 - "expandable-gallery.tsx"
Cohesion: 0.20
Nodes (10): motion@^12.42.2, motion, COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT (+2 more)

### Community 62 - "ref_node_assert"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "check-published-connectivity.mjs"
Cohesion: 0.18
Nodes (8): codes, { content, revision }, hidden, locations, media, pages, routes, sitemap

### Community 64 - "DedicatedPhotoView"
Cohesion: 0.16
Nodes (13): DedicatedPhotoView(), trackCommissionInquiryFromAsset(), trackCreditClick(), trackPortfolioAssetView(), Window, computeInitialPhotoState(), isVideoAsset(), DedicatedPhotoRouteComponent() (+5 more)

### Community 65 - "local-media-db.ts"
Cohesion: 0.19
Nodes (11): getMediaObjectUrl(), inflightReads, objectUrlCache, openBlobDb(), resolveImmediateMediaSrc(), echoPrimePoster(), ManagedMedia, findDuplicateImageInProject() (+3 more)

### Community 66 - "LogoHoverEffect.tsx"
Cohesion: 0.39
Nodes (6): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), FooterBackgroundGradient()

### Community 69 - "api.contact.ts"
Cohesion: 0.39
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 71 - "vault.tsx"
Cohesion: 0.33
Nodes (4): supabase, Route, VaultLayout(), VaultSession

### Community 73 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 86 - "vault-store.ts"
Cohesion: 0.19
Nodes (27): deleteMediaBlob(), isIndexedDbMediaUrl(), extFromMediaSrc(), managedMediaPath(), notifyStudioStoreUpdated(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode() (+19 more)

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `lucide-react`, `requireVaultAdmin`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `inventory-assets.ts`, `package.json`, `UI04_VideoShowcase.tsx`, `__root.tsx`, `site-content.ts`, `vault.pages.tsx`, `localizedText`, `api.project-management.ts`, `api.blob-media.ts`, `start.ts`, `@tanstack/react-router`, `InvoiceManager.tsx`, `vault.media.tsx`, `$discipline.$specialty.$project.index.tsx`, `brand-discovery.tsx`, `DedicatedPhotoView.tsx`, `project-management.server.ts`, `DedicatedPhotoView`, `api.contact.ts`, `vault.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `start.ts` to `lucide-react`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `inventory-assets.ts`, `package.json`, `UI04_VideoShowcase.tsx`, `@tanstack/react-router`, `__root.tsx`, `site-content.ts`, `vault.pages.tsx`, `localizedText`, `published-store.ts`, `InvoiceManager.tsx`, `cn`, `vault.media.tsx`, `$discipline.$specialty.$project.index.tsx`, `brand-discovery.tsx`, `DedicatedPhotoView.tsx`, `index.tsx`, `expandable-gallery.tsx`, `local-media-db.ts`, `LogoHoverEffect.tsx`, `vault.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `DedicatedPhotoView.tsx` to `lucide-react`, `start.ts`, `ProjectManagementWorkspace.tsx`, `InvoiceManager.tsx`, `about.tsx`, `vault.tsx`, `cn`, `package.json`, `vault.media.tsx`, `@tanstack/react-router`, `brand-discovery.tsx`, `$discipline.$specialty.$project.index.tsx`, `__root.tsx`, `vault.pages.tsx`, `localizedText`, `expandable-gallery.tsx`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._