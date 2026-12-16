# Graph Report - Creative Showcase Studio  (2026-12-16)

## Corpus Check
- 214 files · ~252,638 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1903 nodes · 5000 edges · 77 communities (65 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `85f39a82`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- react
- 20261208000100_studio.sql
- media-sizing.ts
- vault.site-content.tsx
- api.private-content.ts
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- DisciplinesMarquee.tsx
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- package.json
- $discipline.$specialty.$project.index.tsx
- audit-cross-system.mjs
- ArrangeMedia.tsx
- compilerOptions
- components.json
- published-store.ts
- test-all-routes-live.mjs
- studio-store.ts
- ping
- startDrag
- vite.config.ts
- ui-types/index.ts
- lucide-react
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- api.project-management.ts
- recover-and-compress.mjs
- site-content.ts
- studio-store.ts
- @tanstack/react-router
- 20261210000400_vault_resources.sql
- @tanstack/react-router
- grow-to-band.mjs
- InvoiceManager.tsx
- deploy.sh
- scripts
- api.blob-media.ts
- admin.blog.tsx
- cn
- ref_node_assert
- 20261112_vault_content.sql
- vault.media.tsx
- $discipline.$specialty.index.tsx
- brand-discovery.tsx
- vault.project-management.tsx
- vault.studio.$.tsx
- project-management.server.ts
- 20261208000300_studio_invoice_archive.sql
- BinaryBannerCanvas.tsx
- ref_node_assert
- check-published-connectivity.mjs
- readPublishedSiteContent
- react
- $discipline.$photoId.tsx
- api.contact.ts
- api.content.ts
- eslint.config.js
- vault.tsx
- vault.pages.tsx
- taxonomy.ts
- __root.tsx
- DedicatedPhotoView.tsx
- storage.server.ts
- vault-store.ts
- devDependencies

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 65 edges
2. `useLocale()` - 56 edges
3. `localizedText()` - 53 edges
4. `FileRoutesByPath` - 50 edges
5. `react` - 50 edges
6. `normalizeProjectSlug()` - 38 edges
7. `withLocale()` - 36 edges
8. `currentLocale()` - 35 edges
9. `ProjectManagementInputError` - 34 edges
10. `isContentReady()` - 34 edges

## Surprising Connections (you probably didn't know these)
- `VaultMediaView()` --indirect_call--> `subscribeToVaultStore()`  [INFERRED]
  src/routes/vault.media.tsx → src/lib/vault-store.ts
- `MediaCoverPickerModal()` --indirect_call--> `subscribeToVaultStore()`  [INFERRED]
  src/routes/vault.pages.tsx → src/lib/vault-store.ts
- `VaultPagesView()` --indirect_call--> `subscribeToVaultStore()`  [INFERRED]
  src/routes/vault.pages.tsx → src/lib/vault-store.ts
- `CustomDatePickerProps` --references--> `Locale`  [EXTRACTED]
  src/components/CustomDatePicker.tsx → src/lib/locale.ts
- `PageHeaderProps` --references--> `KeyValuePair`  [EXTRACTED]
  src/components/ui-types/PageHeader.tsx → src/components/vault/PairedBoxesEditor.tsx

## Import Cycles
- None detected.

## Communities (77 total, 12 thin omitted)

### Community 1 - "react"
Cohesion: 0.15
Nodes (20): lucide-react, react, AboutMilestonesEditor(), AboutSkillsEditor(), BlogBlocksEditor(), initialView, Props, VaultDeleteButton() (+12 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "media-sizing.ts"
Cohesion: 0.27
Nodes (6): processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile(), resizeCanvas(), SizedMediaResult

### Community 4 - "vault.site-content.tsx"
Cohesion: 0.14
Nodes (14): browser(), getAboutEditorialSeedFields(), aboutMilestones(), categories, legacy, sortMilestones(), validateMilestones(), aboutSkills() (+6 more)

### Community 5 - "api.private-content.ts"
Cohesion: 0.60
Nodes (4): saveInvoiceArchive(), headers, json(), Route

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.07
Nodes (62): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+54 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (67): Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute (+59 more)

### Community 9 - "about.tsx"
Cohesion: 0.08
Nodes (26): ABOUT_EDITORIAL_FIELDS, CATEGORY, CATEGORY_FILTERS, createDefaultFilters(), editableAboutIds, FILTER_OPTIONS, FilterKey, Localized (+18 more)

### Community 10 - "DisciplinesMarquee.tsx"
Cohesion: 0.16
Nodes (14): CoverTile(), CoverTileProps, coverTileImage(), DisciplinesMarquee(), EqualCardItem, UI03_EqualCardsGridProps, assetEntries, AssetEntry (+6 more)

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
Nodes (33): dependencies, @aws-sdk/client-s3@^3.1190.0, @aws-sdk/lib-storage@^3.1190.0, clsx@^2.1.1, html-to-image@^1.11.13, lucide-react@^0.575.0, mediabunny@^1.66.6, @radix-ui/react-dropdown-menu@^2.1.16 (+25 more)

### Community 15 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.16
Nodes (29): DedicatedPhotoView(), NotFoundPage(), HiddenPageNotice(), PageHeader(), UI03_EqualCardsGrid(), isContentReady(), subscribeToStudioStore(), useLocale() (+21 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.12
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "ArrangeMedia.tsx"
Cohesion: 0.19
Nodes (16): a, b, c, ArrangeMedia(), move(), save(), Item, Thumbnail (+8 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "published-store.ts"
Cohesion: 0.25
Nodes (19): PublishedPageLoading(), LiquidWaveSpinner(), PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, discardPendingContentSave(), flushContentSave() (+11 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.15
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "studio-store.ts"
Cohesion: 0.17
Nodes (14): projects, defaultProjectToStudioItem(), extractAssetFilename(), getCanonicalProjectSlug(), getCustomPhotoAssets(), getCustomPhotoMetadata(), getPhotoDedupeKey(), isProjectDeleted() (+6 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "startDrag"
Cohesion: 0.67
Nodes (6): startDrag(), cleanup(), drag(), drop(), highlight(), paint()

### Community 25 - "vite.config.ts"
Cohesion: 0.12
Nodes (13): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite, vite (+5 more)

### Community 26 - "ui-types/index.ts"
Cohesion: 0.28
Nodes (9): UITypeCode, KeyValuePair, VaultMediaItem, VaultPageItem, DisciplineRouteData, SpecialtyRouteData, ProjectRouteLoaderData, MediaCardProps (+1 more)

### Community 27 - "lucide-react"
Cohesion: 0.19
Nodes (19): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, readSiteContent() (+11 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.12
Nodes (9): EXTS, files, oversized, ROOTS, walk(), EXTS, files, ROOT (+1 more)

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.09
Nodes (10): BLOG_CATEGORIES, BLOG_POSTS, BlogCategoryMeta, BlogPost, BlogSection, DEFAULT_AUTHOR, DisciplineCard, DISCIPLINES (+2 more)

### Community 31 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "site-content.ts"
Cohesion: 0.17
Nodes (16): Milestone, defaults, Skill, skillRatings, validateSkills(), contentStorage, SITE_TITLE_DEFAULT, isLocalized() (+8 more)

### Community 34 - "studio-store.ts"
Cohesion: 0.24
Nodes (26): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), formatSlugLabel(), looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader() (+18 more)

### Community 35 - "@tanstack/react-router"
Cohesion: 0.06
Nodes (68): @tanstack/react-router, @tanstack/react-start, BackToTop(), BlogCover(), LanguageSwitch(), HiddenPageNoticeProps, PageHeaderProps, consumeLastCapturedError() (+60 more)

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
Cohesion: 0.17
Nodes (16): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), PrivateVaultData, PrivateVaultSnapshot, validatePrivateData(), loadPrivateVaultContent(), savePrivateVaultContent() (+8 more)

### Community 40 - "deploy.sh"
Cohesion: 0.73
Nodes (5): activate(), as_builder(), probe(), deploy.sh script, tip()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "api.blob-media.ts"
Cohesion: 0.70
Nodes (3): readObject(), videoReadRange(), Route

### Community 44 - "cn"
Cohesion: 0.06
Nodes (49): motion@^12.42.2, motion, AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount() (+41 more)

### Community 45 - "ref_node_assert"
Cohesion: 0.24
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 47 - "vault.media.tsx"
Cohesion: 0.38
Nodes (10): ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), getAvailable4DigitCode(), getUsedMediaCodes() (+2 more)

### Community 49 - "$discipline.$specialty.index.tsx"
Cohesion: 0.21
Nodes (21): resolveInventoryImage(), currentLocale(), localizedText(), getDeletedProjectIds(), getStudioProjects(), getGalleryMediaForRoute(), getVaultPages(), isRouteOrAncestorHidden() (+13 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.19
Nodes (11): jspdf@^4.2.1, jspdf, PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64() (+3 more)

### Community 53 - "project-management.server.ts"
Cohesion: 0.05
Nodes (132): studioDatabase(), readInvoiceArchive(), authorized(), headers, json(), RequestContext, csv(), Diagram (+124 more)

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
Nodes (10): readPublishedSiteContent(), siteLocalized(), durationCapsuleHeight(), hasDurationCapsule(), isOngoing(), SkillColumn(), SkillsSection(), t() (+2 more)

### Community 65 - "react"
Cohesion: 0.13
Nodes (26): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeDefinition, GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll() (+18 more)

### Community 67 - "$discipline.$photoId.tsx"
Cohesion: 0.13
Nodes (19): codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), PHOTO_INVENTORY, PhotoInventoryItem (+11 more)

### Community 69 - "api.contact.ts"
Cohesion: 0.39
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 70 - "api.content.ts"
Cohesion: 0.20
Nodes (14): BlobContentSnapshot, savePublishedContent(), preparePublishedSeo(), records(), commitSnapshot(), ContentSnapshot, PUBLIC_CONTENT_KEYS, validateSnapshot() (+6 more)

### Community 73 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 75 - "vault.tsx"
Cohesion: 0.17
Nodes (13): @supabase/supabase-js@^2.117.2, @tanstack/react-query@^5.101.1, @supabase/supabase-js, @tanstack/react-query, Logo(), requestResource(), resourcesQuery(), SearchResults (+5 more)

### Community 77 - "vault.pages.tsx"
Cohesion: 0.20
Nodes (17): PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), VaultVideoPreview(), uploadBlogMedia(), CloudUploadResult, publishInlineMedia() (+9 more)

### Community 78 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 79 - "__root.tsx"
Cohesion: 0.14
Nodes (13): getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), CloseIcon(), Header(), HoverFooter, isDisciplinePath(), MenuIcon() (+5 more)

### Community 80 - "DedicatedPhotoView.tsx"
Cohesion: 0.19
Nodes (15): dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, MediaUsageLink(), projectBackButtonClass, projectBackButtonMobileClass (+7 more)

### Community 84 - "storage.server.ts"
Cohesion: 0.26
Nodes (8): readPublishedContent(), client, deleteObjects(), uploadMedia(), writeObject(), requireVaultAdmin(), Route, Route

### Community 86 - "vault-store.ts"
Cohesion: 0.14
Nodes (31): echoPrimePoster(), extFromMediaSrc(), managedMediaPath(), resolveMediaTitle(), getPublishedArray(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode() (+23 more)

### Community 88 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0, typescript@^5.8.3 (+7 more)

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `react`, `vault.site-content.tsx`, `api.private-content.ts`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `DisciplinesMarquee.tsx`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `lucide-react`, `api.project-management.ts`, `studio-store.ts`, `@tanstack/react-router`, `InvoiceManager.tsx`, `api.blob-media.ts`, `admin.blog.tsx`, `cn`, `vault.media.tsx`, `$discipline.$specialty.index.tsx`, `brand-discovery.tsx`, `vault.project-management.tsx`, `vault.studio.$.tsx`, `project-management.server.ts`, `react`, `$discipline.$photoId.tsx`, `api.contact.ts`, `api.content.ts`, `vault.tsx`, `vault.pages.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`, `storage.server.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `vault.site-content.tsx`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `DisciplinesMarquee.tsx`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `ArrangeMedia.tsx`, `published-store.ts`, `lucide-react`, `@tanstack/react-router`, `InvoiceManager.tsx`, `cn`, `vault.media.tsx`, `$discipline.$specialty.index.tsx`, `brand-discovery.tsx`, `BinaryBannerCanvas.tsx`, `react`, `$discipline.$photoId.tsx`, `vault.tsx`, `vault.pages.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.14532019704433496 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `@tanstack/react-router`, `InvoiceManager.tsx`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `vault.tsx`, `cn`, `vault.pages.tsx`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `DedicatedPhotoView.tsx`, `ArrangeMedia.tsx`, `brand-discovery.tsx`, `__root.tsx`, `vault.media.tsx`, `lucide-react`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Should `vault.site-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14210526315789473 - nodes in this community are weakly interconnected._