# Graph Report - Creative Showcase Studio  (2026-12-16)

## Corpus Check
- 214 files · ~250,277 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1903 nodes · 4986 edges · 81 communities (68 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6df4d907`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- vault.site-content.tsx
- 20261208000100_studio.sql
- media-sizing.ts
- about-milestones.ts
- seo.ts
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- useLocale
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- package.json
- $discipline.$specialty.$project.index.tsx
- audit-cross-system.mjs
- compilerOptions
- components.json
- published-store.ts
- test-all-routes-live.mjs
- isRouteOrAncestorHidden
- ping
- photo-inventory.ts
- vite.config.ts
- dedicated-photo.ts
- lucide-react
- compress-images.mjs
- extract-dominant-colors.mjs
- DisciplinesMarquee.tsx
- api.project-management.ts
- recover-and-compress.mjs
- site-content.ts
- studio-store.ts
- locale.ts
- 20261210000400_vault_resources.sql
- @tanstack/react-router
- grow-to-band.mjs
- InvoiceManager.tsx
- deploy.sh
- scripts
- normalizeProjectSlug
- taxonomy.ts
- cn
- migrate-bilingual-content.mjs
- 20261112_vault_content.sql
- vault.media.tsx
- react
- brand-discovery.tsx
- blog-posts.ts
- requireVaultAdmin
- project-management.server.ts
- 20261208000300_studio_invoice_archive.sql
- BinaryBannerCanvas.tsx
- test-published-sync.mjs
- ref_node_assert
- check-published-connectivity.mjs
- readPublishedSiteContent
- local-media-db.ts
- package.json
- $discipline.$specialty.index.tsx
- ArrangeMedia
- managed-media.ts
- optimize-for-web.mjs
- eslint.config.js
- SelectedWork
- vault.pages.tsx
- __root.tsx
- DedicatedPhotoView.tsx
- admin.tsx
- vault.index.tsx
- storage.server.ts
- vault-store.ts
- devDependencies

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 65 edges
2. `useLocale()` - 56 edges
3. `localizedText()` - 53 edges
4. `FileRoutesByPath` - 50 edges
5. `react` - 50 edges
6. `normalizeProjectSlug()` - 36 edges
7. `withLocale()` - 36 edges
8. `isContentReady()` - 35 edges
9. `currentLocale()` - 35 edges
10. `ProjectManagementInputError` - 34 edges

## Surprising Connections (you probably didn't know these)
- `ProjectRouteLoaderData` --references--> `VaultPageItem`  [EXTRACTED]
  src/routes/$discipline.$specialty.$project.index.tsx → src/lib/vault-store.ts
- `PageNodeCardProps` --references--> `VaultPageItem`  [EXTRACTED]
  src/routes/vault.pages.tsx → src/lib/vault-store.ts
- `VaultMediaView()` --indirect_call--> `subscribeToVaultStore()`  [INFERRED]
  src/routes/vault.media.tsx → src/lib/vault-store.ts
- `MediaCoverPickerModal()` --indirect_call--> `subscribeToVaultStore()`  [INFERRED]
  src/routes/vault.pages.tsx → src/lib/vault-store.ts
- `VaultPagesView()` --indirect_call--> `subscribeToVaultStore()`  [INFERRED]
  src/routes/vault.pages.tsx → src/lib/vault-store.ts

## Import Cycles
- None detected.

## Communities (81 total, 13 thin omitted)

### Community 1 - "vault.site-content.tsx"
Cohesion: 0.22
Nodes (11): AboutMilestonesEditor(), getAboutEditorialSeedFields(), sortMilestones(), appearanceSettings, publishSiteContent(), SitePageId, editableDraft(), EditableSiteContent (+3 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "media-sizing.ts"
Cohesion: 0.24
Nodes (7): uploadBlogMedia(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile(), resizeCanvas(), SizedMediaResult

### Community 4 - "about-milestones.ts"
Cohesion: 0.31
Nodes (5): categories, CategoryKey, legacy, Milestone, validateMilestones()

### Community 5 - "seo.ts"
Cohesion: 0.13
Nodes (30): CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale, absoluteUrl(), getSiteUrl(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH (+22 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.03
Nodes (5): COUPLED_LOGO_PAIRS, CoupledOption, CoupledPair, MOODBOARD_GRID_IMAGES, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.06
Nodes (79): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+71 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (70): Route, Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute (+62 more)

### Community 9 - "about.tsx"
Cohesion: 0.08
Nodes (20): ABOUT_EDITORIAL_FIELDS, CATEGORY, CATEGORY_FILTERS, editableAboutIds, FILTER_OPTIONS, FilterKey, Localized, CARPET_LOVERS_PHOTOS (+12 more)

### Community 10 - "useLocale"
Cohesion: 0.16
Nodes (15): motion, MediaUsageLink(), PublishedPageLoading(), LiquidWaveSpinner(), LiquidWaveSpinnerProps, sizeClasses, HiddenPageNoticeProps, EqualCardItem (+7 more)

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
Cohesion: 0.08
Nodes (24): dependencies, @aws-sdk/client-s3@^3.1190.0, clsx@^2.1.1, html-to-image@^1.11.13, lucide-react@^0.575.0, motion@^12.42.2, react@^19.2.0, tailwind-merge@^3.5.0 (+16 more)

### Community 15 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.20
Nodes (19): HiddenPageNotice(), PageHeader(), UI03_EqualCardsGrid(), resolveInventoryImage(), detectedScript(), localizedText(), subscribeToVaultStore(), computeChildCardsForRoute() (+11 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.12
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "published-store.ts"
Cohesion: 0.05
Nodes (64): @tanstack/react-start@^1.169.4, @tanstack/react-query, @tanstack/react-start, PublishStatus(), consumeLastCapturedError(), renderErrorPage(), isNonPublicPath(), requestLocales (+56 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.15
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "isRouteOrAncestorHidden"
Cohesion: 0.20
Nodes (14): a, b, c, applyGalleryOrder(), galleryKey(), moveGalleryItem(), galleryForEditor(), galleryMedia() (+6 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "photo-inventory.ts"
Cohesion: 0.16
Nodes (13): codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap, stemMap (+5 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.33
Nodes (3): projectRoot, WATCH_ROOT_FILES, WATCH_TOP

### Community 26 - "dedicated-photo.ts"
Cohesion: 0.24
Nodes (15): PageHeaderProps, KeyValuePair, buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), DedicatedPhotoLoaderData, formatSlugLabel(), resolveDedicatedPhotoLoader() (+7 more)

### Community 27 - "lucide-react"
Cohesion: 0.21
Nodes (19): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), DisciplinesMarquee(), NotFoundPage(), SITE_TITLE_DEFAULT, readSiteContent() (+11 more)

### Community 28 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "DisciplinesMarquee.tsx"
Cohesion: 0.07
Nodes (30): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), coverSources() (+22 more)

### Community 31 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "site-content.ts"
Cohesion: 0.23
Nodes (11): defaults, Skill, skillRatings, validateSkills(), isLocalized(), Localized, previousLandingCopy, SiteContent (+3 more)

### Community 34 - "studio-store.ts"
Cohesion: 0.16
Nodes (21): projects, contentStorage, isContentReady(), defaultProjectToStudioItem(), extractAssetFilename(), getCanonicalProjectSlug(), getCustomPhotoAssets(), getCustomPhotoMetadata() (+13 more)

### Community 35 - "locale.ts"
Cohesion: 0.35
Nodes (9): LanguageSwitch(), DEFAULT_LOCALE, localeFromPath(), LocaleState, stripLocale(), switchLocaleUrl(), withLocale(), nearestEdge() (+1 more)

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "@tanstack/react-router"
Cohesion: 0.08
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

### Community 42 - "normalizeProjectSlug"
Cohesion: 0.40
Nodes (14): getPhotoItemBySlugOrCode(), normalizeDisciplineSlug(), normalizeProjectSlug(), normalizeSpecialtySlug(), slugify(), buildAssignedRoute(), ensureMediaItemDynamicFields(), getInitialScannedMedia() (+6 more)

### Community 43 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 44 - "cn"
Cohesion: 0.08
Nodes (31): @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-dropdown-menu, HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem (+23 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.57
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 47 - "vault.media.tsx"
Cohesion: 0.19
Nodes (18): PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup() (+10 more)

### Community 49 - "react"
Cohesion: 0.22
Nodes (19): lucide-react, react, BackToTop(), BlogCover(), dedicatedPhotoHead(), currentLocale(), jsonLdScript(), pageHead() (+11 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.29
Nodes (7): jspdf@^4.2.1, jspdf, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 51 - "blog-posts.ts"
Cohesion: 0.12
Nodes (20): AboutSkillsEditor(), BlogBlocksEditor(), Props, VaultDeleteButton(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory (+12 more)

### Community 52 - "requireVaultAdmin"
Cohesion: 0.31
Nodes (8): saveInvoiceArchive(), validatePrivateData(), deleteObjects(), requireVaultAdmin(), Route, headers, json(), Route

### Community 53 - "project-management.server.ts"
Cohesion: 0.05
Nodes (124): PEYDA_BASE64, studioDatabase(), readInvoiceArchive(), authorized(), headers, json(), RequestContext, csv() (+116 more)

### Community 59 - "BinaryBannerCanvas.tsx"
Cohesion: 0.36
Nodes (6): BinaryBannerCanvas(), Cell, digitAtlas(), drawShape(), GRID_SHADES, smooth()

### Community 62 - "ref_node_assert"
Cohesion: 0.20
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "check-published-connectivity.mjs"
Cohesion: 0.18
Nodes (8): codes, { content, revision }, hidden, locations, media, pages, routes, sitemap

### Community 64 - "readPublishedSiteContent"
Cohesion: 0.29
Nodes (11): createDefaultFilters(), aboutMilestones(), readPublishedSiteContent(), siteLocalized(), AboutPage(), Hero(), SkillColumn(), SkillsSection() (+3 more)

### Community 65 - "local-media-db.ts"
Cohesion: 0.17
Nodes (20): CoverTile(), CoverTileProps, GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps (+12 more)

### Community 66 - "package.json"
Cohesion: 0.13
Nodes (14): @aws-sdk/lib-storage@^3.1190.0, mediabunny@^1.66.6, react-dom@^19.2.0, @supabase/postgrest-js@^2.117.2, @supabase/supabase-js@^2.117.2, name, private, sideEffects (+6 more)

### Community 67 - "$discipline.$specialty.index.tsx"
Cohesion: 0.11
Nodes (30): UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), looksLikeMediaCode(), redirectToCanonicalPath() (+22 more)

### Community 68 - "ArrangeMedia"
Cohesion: 0.52
Nodes (7): ArrangeMedia(), cleanup(), drag(), drop(), highlight(), paint(), save()

### Community 71 - "managed-media.ts"
Cohesion: 0.29
Nodes (8): resolveKnownAssetFile(), echoPrimePoster(), extFromMediaSrc(), ManagedMedia, managedMediaPath(), resolveMediaTitle(), filenameKeyFromSrc(), portfolioMediaKey()

### Community 72 - "optimize-for-web.mjs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 73 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 74 - "SelectedWork"
Cohesion: 0.70
Nodes (5): SelectedWork(), WorkImage(), WorkLink(), WorkMetadata(), WorkOrbit()

### Community 77 - "vault.pages.tsx"
Cohesion: 0.20
Nodes (17): UI_TYPE_LIST, ArrangeTile, Item, Thumbnail, VaultVideoPreview(), CloudUploadResult, publishInlineMedia(), sanitizeFileName() (+9 more)

### Community 79 - "__root.tsx"
Cohesion: 0.15
Nodes (11): Logo(), CloseIcon(), ErrorComponent(), Header(), isDisciplinePath(), MenuIcon(), MobileNav(), RootShell() (+3 more)

### Community 80 - "DedicatedPhotoView.tsx"
Cohesion: 0.21
Nodes (15): @tanstack/react-router, dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, DedicatedPhotoView(), projectBackButtonClass (+7 more)

### Community 84 - "storage.server.ts"
Cohesion: 0.24
Nodes (7): client, readObject(), uploadMedia(), writeObject(), videoReadRange(), Route, Route

### Community 86 - "vault-store.ts"
Cohesion: 0.26
Nodes (18): getPublishedArray(), notifyStudioStoreUpdated(), addDeletedKeys(), deleteVaultMedia(), deleteVaultPage(), getInitialScannedPages(), getVaultMedia(), getVaultPages() (+10 more)

### Community 88 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, nitro@3.0.260603-beta, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0 (+13 more)

## Knowledge Gaps
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `DedicatedPhotoView.tsx` to `vault.site-content.tsx`, `seo.ts`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `useLocale`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `published-store.ts`, `dedicated-photo.ts`, `lucide-react`, `DisciplinesMarquee.tsx`, `api.project-management.ts`, `locale.ts`, `@tanstack/react-router`, `InvoiceManager.tsx`, `vault.media.tsx`, `react`, `blog-posts.ts`, `requireVaultAdmin`, `project-management.server.ts`, `local-media-db.ts`, `package.json`, `$discipline.$specialty.index.tsx`, `vault.pages.tsx`, `__root.tsx`, `admin.tsx`, `vault.index.tsx`, `storage.server.ts`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `vault.site-content.tsx`, `seo.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `useLocale`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `published-store.ts`, `lucide-react`, `DisciplinesMarquee.tsx`, `locale.ts`, `InvoiceManager.tsx`, `cn`, `vault.media.tsx`, `blog-posts.ts`, `BinaryBannerCanvas.tsx`, `local-media-db.ts`, `package.json`, `$discipline.$specialty.index.tsx`, `vault.pages.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `package.json`, `seo.ts`, `ProjectManagementWorkspace.tsx`, `InvoiceManager.tsx`, `about.tsx`, `useLocale`, `cn`, `vault.pages.tsx`, `package.json`, `vault.media.tsx`, `DedicatedPhotoView.tsx`, `$discipline.$specialty.$project.index.tsx`, `__root.tsx`, `blog-posts.ts`, `published-store.ts`, `lucide-react`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `seo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1253968253968254 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._