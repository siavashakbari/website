# Graph Report - Creative Showcase Studio  (2026-12-11)

## Corpus Check
- 198 files · ~247,734 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1819 nodes · 4678 edges · 77 communities (68 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `82724a2c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.index.tsx
- DedicatedPhotoView.tsx
- published-store.ts
- project-management-model.ts
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- project-management-export.server.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- locale.ts
- compilerOptions
- components.json
- isContentReady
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
- blobCredentials
- recover-and-compress.mjs
- __root.tsx
- $discipline.$specialty.$project.index.tsx
- eslint.config.js
- package.json
- server.ts
- grow-to-band.mjs
- useLocale
- seo.ts
- scripts
- compress-images.mjs
- ref_node_fs
- cn
- migrate-bilingual-content.mjs
- 20261210000400_vault_resources.sql
- inventory-assets.ts
- vault.pages.tsx
- @tanstack/react-router
- brand-discovery.tsx
- withLocale
- api.contact.ts
- project-management-telegram.server.ts
- AboutPage
- about-skills.ts
- project-management.server.ts
- 20261112_vault_content.sql
- resources-telegram.server.ts
- SelectedWork
- ref_node_assert
- vercel-private-content.server.ts
- DedicatedPhotoView.tsx
- vault.blog.tsx
- vault.media.tsx
- photo-inventory.ts
- local-media-db.ts
- expandable-gallery.tsx
- migrate-studio-invoices.mjs
- BinaryBannerCanvas.tsx
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 62 edges
2. `useLocale()` - 52 edges
3. `FileRoutesByPath` - 47 edges
4. `localizedText()` - 47 edges
5. `react` - 46 edges
6. `normalizeProjectSlug()` - 37 edges
7. `ProjectManagementInputError` - 34 edges
8. `currentLocale()` - 33 edges
9. `isContentReady()` - 33 edges
10. `getVaultPages()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `ProjectManagementProject()` --calls--> `ProjectManagementWorkspace()`  [EXTRACTED]
  src/routes/vault.project-management.projects.$projectId.tsx → src/components/vault/ProjectManagementWorkspace.tsx
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts
- `PageNodeCardProps` --references--> `VaultPageItem`  [EXTRACTED]
  src/routes/vault.pages.tsx → src/lib/vault-store.ts
- `FileRoutesById` --references--> `Route`  [EXTRACTED]
  src/routeTree.gen.ts → src/routes/__root.tsx
- `RootComponent()` --indirect_call--> `startPublishedContentSync()`  [INFERRED]
  src/routes/__root.tsx → src/lib/published-store.ts

## Import Cycles
- None detected.

## Communities (77 total, 9 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.28
Nodes (23): buildLivePhotoViewState(), resolveInventoryImage(), getCanonicalProjectSlug(), getDeletedProjectIds(), getStudioProjects(), isProjectDeleted(), normalizeProjectSlug(), getDeletedVaultPageKeys() (+15 more)

### Community 3 - "DedicatedPhotoView.tsx"
Cohesion: 0.09
Nodes (34): Project, projects, contentStorage, isVercelContentBackend, defaultProjectToStudioItem(), extractAssetFilename(), getCustomPhotoAssets(), getCustomPhotoMetadata() (+26 more)

### Community 4 - "published-store.ts"
Cohesion: 0.08
Nodes (38): SIGNATURE_DATA_URL, Logo(), AdminInvoicesView(), readLocalCollection(), trashButton, PublishStatus(), loadPrivateVaultContent(), savePrivateVaultContent() (+30 more)

### Community 5 - "project-management-model.ts"
Cohesion: 0.07
Nodes (39): EditProps, FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter(), initialView, zoomLimit() (+31 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.03
Nodes (5): COUPLED_LOGO_PAIRS, CoupledOption, CoupledPair, MOODBOARD_GRID_IMAGES, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.16
Nodes (35): FlowRecordInspector(), TransactionEdit(), Editor(), Field(), RemoveRecord(), BoardImage(), ClientEditor(), Clients() (+27 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (66): Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute (+58 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (18): ABOUT_EDITORIAL_FIELDS, CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, easeOut, editableAboutIds (+10 more)

### Community 10 - "project-management-export.server.ts"
Cohesion: 0.10
Nodes (31): ProjectFlow(), saveLink(), select(), Diagram, escapeHtml(), ExportFormat, ExportMode, exportSignature() (+23 more)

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
Nodes (21): dependencies, lucide-react@^0.575.0, mediabunny@^1.66.6, motion@^12.42.2, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0, @supabase/supabase-js@^2.117.2 (+13 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.16
Nodes (30): extFromMediaSrc(), vercelMediaPath(), resolveMediaTitle(), getPublishedArray(), notifyStudioStoreUpdated(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode() (+22 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "locale.ts"
Cohesion: 0.20
Nodes (17): isNonPublicPath(), localeFromPath(), LocaleState, stripLocale(), switchLocaleUrl(), withLocale(), collections, preparePublishedSeo() (+9 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "isContentReady"
Cohesion: 0.33
Nodes (16): looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader(), getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), isContentReady(), getPhotoItemBySlugOrCode() (+8 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.16
Nodes (17): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones() (+9 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0, typescript@^5.8.3 (+7 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite, vite (+5 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 27 - "contact.tsx"
Cohesion: 0.17
Nodes (23): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), SITE_TITLE_DEFAULT, appearanceSettings, previousLandingCopy, readPublishedSiteContent() (+15 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "blobCredentials"
Cohesion: 0.22
Nodes (17): @supabase/supabase-js, @vercel/blob, blobCredentials(), notifyIndexNow(), validateSnapshot(), SITE_CONTENT_KEY, requireVaultAdmin(), initializeVercelPublishedContent() (+9 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "__root.tsx"
Cohesion: 0.14
Nodes (15): LanguageSwitch(), nearestEdge(), getPublishedHydrationSnapshot(), seedPublishedContent(), CloseIcon(), computeVisibleNavItems(), Header(), HoverFooter (+7 more)

### Community 34 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.13
Nodes (34): NotFoundPage(), PublishedPageLoading(), HiddenPageNotice(), UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeader(), UI01_VerticalScroll() (+26 more)

### Community 35 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 36 - "package.json"
Cohesion: 0.15
Nodes (12): clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, @tanstack/react-query@^5.101.1, name, private, sideEffects, type (+4 more)

### Community 37 - "server.ts"
Cohesion: 0.12
Nodes (20): @tanstack/react-start@^1.169.4, @tanstack/react-start, consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, requestLocales, withRequestLocale(), ContentSnapshot (+12 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "useLocale"
Cohesion: 0.17
Nodes (15): CoverTile(), CoverTileProps, coverTileImage(), DisciplinesMarquee(), HiddenPageNoticeProps, EqualCardItem, UI03_EqualCardsGridProps, UI04_VideoShowcaseProps (+7 more)

### Community 40 - "seo.ts"
Cohesion: 0.20
Nodes (9): CustomDatePickerProps, Locale, OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, PageSeoInput, SITE_DESCRIPTION, SITE_NAME (+1 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "ref_node_fs"
Cohesion: 0.13
Nodes (3): [mode, directory], types, browser()

### Community 44 - "cn"
Cohesion: 0.13
Nodes (21): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem (+13 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.67
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 47 - "inventory-assets.ts"
Cohesion: 0.09
Nodes (28): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), GalleryMediaItem (+20 more)

### Community 48 - "vault.pages.tsx"
Cohesion: 0.14
Nodes (20): UI_TYPE_LIST, uploadBlogMedia(), CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), processImageFile(), ProcessMediaOptions (+12 more)

### Community 49 - "@tanstack/react-router"
Cohesion: 0.06
Nodes (28): @tanstack/react-router, projectManagementHandlers, Route, Route, Route, Route, Route, Route (+20 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.36
Nodes (6): PEYDA_BASE64, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 51 - "withLocale"
Cohesion: 0.17
Nodes (25): lucide-react, motion, react, BackToTop(), MONTH_NAMES, WEEK_DAYS, formatTime(), VideoPlayer() (+17 more)

### Community 52 - "api.contact.ts"
Cohesion: 0.36
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 53 - "project-management-telegram.server.ts"
Cohesion: 0.16
Nodes (35): activeProject(), nextAction(), nextWeekday(), openTask(), getProject(), getSettings(), projectManagementRows(), projectTasks() (+27 more)

### Community 54 - "AboutPage"
Cohesion: 0.31
Nodes (10): AboutPage(), createDefaultFilters(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection(), t(), Timeline() (+2 more)

### Community 55 - "about-skills.ts"
Cohesion: 0.24
Nodes (8): validateMilestones(), defaults, Skill, skillRatings, validateSkills(), isLocalized(), Localized, validateSiteContent()

### Community 56 - "project-management.server.ts"
Cohesion: 0.23
Nodes (28): authorized(), headers, json(), RequestContext, csv(), projectManagementBackup(), Entry, TaskRecord (+20 more)

### Community 59 - "resources-telegram.server.ts"
Cohesion: 0.19
Nodes (21): projectManagementDb(), ProjectManagementDb, Resource, resourceLimits, deleteResource(), resourceDescription(), resourceName(), resourceTags() (+13 more)

### Community 61 - "SelectedWork"
Cohesion: 0.70
Nodes (5): SelectedWork(), WorkImage(), WorkLink(), WorkMetadata(), WorkOrbit()

### Community 62 - "ref_node_assert"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "vercel-private-content.server.ts"
Cohesion: 0.39
Nodes (10): invoiceDatabase(), readInvoiceArchive(), readVercelPrivateContent(), readWithEtag(), saveInvoiceArchive(), saveVercelPrivateContent(), validatePrivateData(), headers (+2 more)

### Community 64 - "DedicatedPhotoView.tsx"
Cohesion: 0.19
Nodes (16): computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), SiblingNavTarget, synthesizePhotoFromVault() (+8 more)

### Community 65 - "vault.blog.tsx"
Cohesion: 0.15
Nodes (17): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+9 more)

### Community 66 - "vault.media.tsx"
Cohesion: 0.19
Nodes (20): PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), ManagedMedia, managedMediaFromUrl() (+12 more)

### Community 67 - "photo-inventory.ts"
Cohesion: 0.15
Nodes (14): DedicatedPhotoLoaderData, codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap (+6 more)

### Community 68 - "local-media-db.ts"
Cohesion: 0.29
Nodes (12): deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl(), objectUrlCache, openBlobDb(), resolveImmediateMediaSrc(), resolveVideoPoster() (+4 more)

### Community 69 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 70 - "migrate-studio-invoices.mjs"
Cohesion: 0.48
Nodes (5): blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

### Community 71 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.$specialty.index.tsx`, `published-store.ts`, `project-management-model.ts`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `project-management-export.server.ts`, `dependencies`, `locale.ts`, `isContentReady`, `vault.site-content.tsx`, `contact.tsx`, `blobCredentials`, `__root.tsx`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `useLocale`, `inventory-assets.ts`, `vault.pages.tsx`, `brand-discovery.tsx`, `withLocale`, `api.contact.ts`, `project-management-telegram.server.ts`, `resources-telegram.server.ts`, `vercel-private-content.server.ts`, `DedicatedPhotoView.tsx`, `vault.blog.tsx`, `vault.media.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `react` connect `withLocale` to `$discipline.$specialty.index.tsx`, `published-store.ts`, `project-management-model.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `dependencies`, `isContentReady`, `vault.site-content.tsx`, `contact.tsx`, `__root.tsx`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `useLocale`, `cn`, `inventory-assets.ts`, `vault.pages.tsx`, `brand-discovery.tsx`, `DedicatedPhotoView.tsx`, `vault.blog.tsx`, `vault.media.tsx`, `local-media-db.ts`, `expandable-gallery.tsx`, `BinaryBannerCanvas.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `DedicatedPhotoView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09365079365079365 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `blobCredentials` to `migrate-videos-to-vercel.mjs`, `package.json`, `migrate-studio-invoices.mjs`, `ref_node_fs`, `dependencies`, `vault.pages.tsx`, `project-management.server.ts`, `ref_node_assert`, `vercel-private-content.server.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `published-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08315863032844165 - nodes in this community are weakly interconnected._
- **Should `project-management-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07342995169082125 - nodes in this community are weakly interconnected._