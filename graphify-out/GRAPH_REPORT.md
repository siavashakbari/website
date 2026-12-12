# Graph Report - Creative Showcase Studio  (2026-12-12)

## Corpus Check
- 205 files · ~249,564 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1856 nodes · 4845 edges · 88 communities (65 shown, 23 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `60273be0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- migrate-videos-to-vercel.mjs
- UI04_VideoShowcase.tsx
- studio-store.ts
- __root.tsx
- api.project-management.ts
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- seo.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- $discipline.$specialty.$project.index.tsx
- compilerOptions
- components.json
- lucide-react
- test-all-routes-live.mjs
- site-content.ts
- ping
- devDependencies
- vite.config.ts
- 20261208000100_studio.sql
- localizedText
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- api.contact.ts
- recover-and-compress.mjs
- __root.tsx
- index.ts
- eslint.config.js
- package.json
- locale.ts
- grow-to-band.mjs
- vault.media.tsx
- taxonomy.ts
- scripts
- compress-images.mjs
- ref_node_fs
- cn
- migrate-bilingual-content.mjs
- 20261210000400_vault_resources.sql
- inventory-assets.ts
- vault.pages.tsx
- LogoHoverEffect.tsx
- brand-discovery.tsx
- normalizeProjectSlug
- DedicatedPhotoView.tsx
- project-management-telegram.server.ts
- @tanstack/react-router
- vault.site-content.tsx
- media-sizing.ts
- 20261112_vault_content.sql
- index.tsx
- test-published-sync.mjs
- ref_node_assert
- admin.tsx
- admin.blog.tsx
- vault.blog.tsx
- admin.index.tsx
- photo-inventory.ts
- local-media-db.ts
- admin.inventory.tsx
- migrate-studio-invoices.mjs
- admin.invoices.tsx
- admin.projects.tsx
- vault.index.tsx
- 20261208000300_studio_invoice_archive.sql
- vault.invoices.tsx
- vault.project-management.tsx
- vault.project-management.index.tsx
- Route
- Route
- AboutPage
- about-milestones.ts
- inventory-assets.ts
- SelectedWork

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 64 edges
2. `useLocale()` - 56 edges
3. `localizedText()` - 52 edges
4. `FileRoutesByPath` - 51 edges
5. `react` - 47 edges
6. `normalizeProjectSlug()` - 37 edges
7. `withLocale()` - 36 edges
8. `currentLocale()` - 35 edges
9. `ProjectManagementInputError` - 34 edges
10. `isContentReady()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `FileRoutesById` --references--> `Route`  [EXTRACTED]
  src/routeTree.gen.ts → src/routes/__root.tsx
- `RootComponent()` --indirect_call--> `startPublishedContentSync()`  [INFERRED]
  src/routes/__root.tsx → src/lib/published-store.ts
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `notifyProjectManagementTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (88 total, 23 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "UI04_VideoShowcase.tsx"
Cohesion: 0.24
Nodes (11): MediaUsageLink(), UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard(), VideoShowcaseItem, formatTime(), VideoPlayer(), VideoPlayerProps (+3 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.19
Nodes (15): projects, defaultProjectToStudioItem(), extractAssetFilename(), getCustomPhotoAssets(), getCustomPhotoMetadata(), getMergedPhotoInventory(), getPhotoDedupeKey(), getPhotosByProject() (+7 more)

### Community 4 - "__root.tsx"
Cohesion: 0.08
Nodes (41): SIGNATURE_DATA_URL, Logo(), PublishedPageLoading(), LiquidWaveSpinner(), AdminInvoicesView(), readLocalCollection(), PublishStatus(), loadPrivateVaultContent() (+33 more)

### Community 5 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.06
Nodes (72): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+64 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (66): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+58 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (18): ABOUT_EDITORIAL_FIELDS, CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, easeOut, editableAboutIds (+10 more)

### Community 10 - "seo.ts"
Cohesion: 0.15
Nodes (32): currentLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, pageHead() (+24 more)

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
Cohesion: 0.09
Nodes (22): dependencies, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, mediabunny@^1.66.6, motion@^12.42.2, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0 (+14 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.16
Nodes (31): deleteMediaBlob(), isIndexedDbMediaUrl(), extFromMediaSrc(), vercelMediaPath(), resolveMediaTitle(), notifyStudioStoreUpdated(), addDeletedKeys(), buildAssignedRoute() (+23 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.12
Nodes (22): UITypeCode, projectBackButtonMobileClass, isContentReady(), getDeletedProjectIds(), FLAT_FIELDS, getDeletedVaultPageKeys(), computeClientDisciplineState(), computeInitialDisciplineState() (+14 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "lucide-react"
Cohesion: 0.36
Nodes (11): lucide-react, BackToTop(), localizedText(), siteLocalized(), getBlogPostBySlug(), getMergedBlogPosts(), subscribeToStudioStore(), BlogIndexPage() (+3 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "site-content.ts"
Cohesion: 0.18
Nodes (14): defaults, Skill, skillRatings, validateSkills(), contentStorage, isLocalized(), Localized, previousLandingCopy (+6 more)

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

### Community 27 - "localizedText"
Cohesion: 0.23
Nodes (18): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), NotFoundPage(), readPublishedSiteContent(), readSiteContent(), SITE_SEED (+10 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "api.contact.ts"
Cohesion: 0.39
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "__root.tsx"
Cohesion: 0.13
Nodes (16): seedPublishedContent(), SITE_DESCRIPTION, SITE_TITLE_DEFAULT, CloseIcon(), computeVisibleNavItems(), ErrorComponent(), Header(), HoverFooter (+8 more)

### Community 34 - "index.ts"
Cohesion: 0.48
Nodes (6): GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps

### Community 35 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 36 - "package.json"
Cohesion: 0.15
Nodes (12): clsx@^2.1.1, react-dom@^19.2.0, tailwind-merge@^3.5.0, @tanstack/react-query@^5.101.1, name, private, sideEffects, type (+4 more)

### Community 37 - "locale.ts"
Cohesion: 0.06
Nodes (66): @supabase/supabase-js, @tanstack/react-start, @vercel/blob, CustomDatePickerProps, blobCredentials(), consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE (+58 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "vault.media.tsx"
Cohesion: 0.27
Nodes (14): ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), mediaUsageUrl(), waitForPublishedContentSave() (+6 more)

### Community 40 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 44 - "cn"
Cohesion: 0.10
Nodes (27): motion, react, MONTH_NAMES, WEEK_DAYS, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel (+19 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.26
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 47 - "inventory-assets.ts"
Cohesion: 0.18
Nodes (16): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI01_VerticalScroll() (+8 more)

### Community 48 - "vault.pages.tsx"
Cohesion: 0.14
Nodes (24): PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), CloudUploadResult, publishInlineMedia() (+16 more)

### Community 49 - "LogoHoverEffect.tsx"
Cohesion: 0.39
Nodes (6): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), FooterBackgroundGradient()

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 51 - "normalizeProjectSlug"
Cohesion: 0.28
Nodes (25): buildLivePhotoViewState(), resolveInventoryImage(), getPublishedArray(), getCanonicalProjectSlug(), getStudioProjects(), isProjectDeleted(), buildPhotoUrl(), normalizeDisciplineSlug() (+17 more)

### Community 52 - "DedicatedPhotoView.tsx"
Cohesion: 0.13
Nodes (23): dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView() (+15 more)

### Community 53 - "project-management-telegram.server.ts"
Cohesion: 0.06
Nodes (122): authorized(), headers, json(), RequestContext, csv(), Diagram, escapeHtml(), ExportFormat (+114 more)

### Community 54 - "@tanstack/react-router"
Cohesion: 0.14
Nodes (20): @tanstack/react-router, CoverTile(), CoverTileProps, coverTileImage(), DisciplinesMarquee(), LanguageSwitch(), HiddenPageNotice(), HiddenPageNoticeProps (+12 more)

### Community 55 - "vault.site-content.tsx"
Cohesion: 0.23
Nodes (11): AboutMilestonesEditor(), aboutMilestones(), sortMilestones(), appearanceSettings, SitePageId, getAboutEditorialSeedFields(), editableDraft(), EditableSiteContent (+3 more)

### Community 56 - "media-sizing.ts"
Cohesion: 0.31
Nodes (6): processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile(), resizeCanvas(), SizedMediaResult

### Community 59 - "index.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 62 - "ref_node_assert"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 65 - "vault.blog.tsx"
Cohesion: 0.12
Nodes (22): AboutSkillsEditor(), BlogBlocksEditor(), Props, VaultDeleteButton(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory (+14 more)

### Community 67 - "photo-inventory.ts"
Cohesion: 0.16
Nodes (24): computeClientPhotoState(), DedicatedPhotoLoaderData, looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader(), synthesizePhotoFromVault(), codeMap, computeItemSeoSlug() (+16 more)

### Community 68 - "local-media-db.ts"
Cohesion: 0.31
Nodes (8): getMediaObjectUrl(), inflightReads, objectUrlCache, openBlobDb(), resolveImmediateMediaSrc(), findDuplicateImageInProject(), sameImage(), sampleImage()

### Community 70 - "migrate-studio-invoices.mjs"
Cohesion: 0.48
Nodes (5): blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

### Community 84 - "AboutPage"
Cohesion: 0.31
Nodes (10): AboutPage(), createDefaultFilters(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection(), t(), Timeline() (+2 more)

### Community 85 - "about-milestones.ts"
Cohesion: 0.36
Nodes (5): categories, CategoryKey, legacy, Milestone, validateMilestones()

### Community 86 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile()

### Community 87 - "SelectedWork"
Cohesion: 0.70
Nodes (5): SelectedWork(), WorkImage(), WorkLink(), WorkMetadata(), WorkOrbit()

## Knowledge Gaps
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `__root.tsx`, `api.project-management.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `seo.ts`, `dependencies`, `$discipline.$specialty.$project.index.tsx`, `lucide-react`, `localizedText`, `api.contact.ts`, `__root.tsx`, `index.ts`, `package.json`, `locale.ts`, `vault.media.tsx`, `inventory-assets.ts`, `vault.pages.tsx`, `brand-discovery.tsx`, `DedicatedPhotoView.tsx`, `project-management-telegram.server.ts`, `vault.site-content.tsx`, `admin.tsx`, `admin.blog.tsx`, `vault.blog.tsx`, `admin.index.tsx`, `photo-inventory.ts`, `admin.inventory.tsx`, `admin.invoices.tsx`, `admin.projects.tsx`, `vault.index.tsx`, `vault.invoices.tsx`, `vault.project-management.tsx`, `vault.project-management.index.tsx`, `Route`, `Route`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `UI04_VideoShowcase.tsx`, `__root.tsx`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `dependencies`, `$discipline.$specialty.$project.index.tsx`, `lucide-react`, `localizedText`, `__root.tsx`, `index.ts`, `package.json`, `vault.media.tsx`, `inventory-assets.ts`, `vault.pages.tsx`, `LogoHoverEffect.tsx`, `brand-discovery.tsx`, `DedicatedPhotoView.tsx`, `@tanstack/react-router`, `vault.site-content.tsx`, `index.tsx`, `vault.blog.tsx`, `photo-inventory.ts`, `local-media-db.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `__root.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08051948051948052 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `locale.ts` to `migrate-videos-to-vercel.mjs`, `package.json`, `migrate-studio-invoices.mjs`, `ref_node_fs`, `dependencies`, `vault.pages.tsx`, `project-management-telegram.server.ts`, `ref_node_assert`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._
- **Should `ProjectManagementWorkspace.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06190476190476191 - nodes in this community are weakly interconnected._