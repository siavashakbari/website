# Graph Report - Creative Showcase Studio  (2026-12-16)

## Corpus Check
- 222 files · ~255,160 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1964 nodes · 5179 edges · 71 communities (61 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `097c4823`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- site-content.ts
- 20261208000100_studio.sql
- vault.assets-delivery.tsx
- vault.pages.tsx
- site-content.ts
- visual-identity-assets.ts
- vault.tsx
- routeTree.gen.ts
- about.tsx
- uploadToCloudStorage
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- package.json
- @tanstack/react-router
- audit-cross-system.mjs
- ref_node_assert
- compilerOptions
- components.json
- taxonomy.ts
- test-all-routes-live.mjs
- delivery-store.server.ts
- ping
- photo-inventory.ts
- api.contact.ts
- ProjectManagementWorkspace.tsx
- lucide-react
- eslint.config.js
- extract-dominant-colors.mjs
- disciplines.ts
- local-media-db.ts
- recover-and-compress.mjs
- inventory-assets.ts
- dedicated-photo.ts
- expandable-gallery.tsx
- 20261210000400_vault_resources.sql
- vault.media.tsx
- ref_node_fs
- InvoiceManager.tsx
- deploy.sh
- scripts
- published-store.ts
- locale.ts
- cn
- PairedBoxesEditor.tsx
- 20261112_vault_content.sql
- ArrangeMedia
- vite.config.ts
- brand-discovery.tsx
- vault.blog.tsx
- api.project-management.ts
- project-management.server.ts
- 20261208000300_studio_invoice_archive.sql
- BinaryBannerCanvas.tsx
- api.blob-media.ts
- ref_node_assert
- check-published-connectivity.mjs
- vault.project-management.projects.$projectId.tsx
- $discipline.$specialty.index.tsx
- eslint.config.js
- __root.tsx
- DedicatedPhotoView.tsx
- requireVaultAdmin
- vault-store.ts

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 68 edges
2. `useLocale()` - 56 edges
3. `localizedText()` - 53 edges
4. `FileRoutesByPath` - 53 edges
5. `react` - 51 edges
6. `withLocale()` - 36 edges
7. `normalizeProjectSlug()` - 36 edges
8. `currentLocale()` - 35 edges
9. `isContentReady()` - 35 edges
10. `ProjectManagementInputError` - 34 edges

## Surprising Connections (you probably didn't know these)
- `send()` --calls--> `save()`  [EXTRACTED]
  scripts/test-assets-delivery.mjs → src/lib/delivery-store.server.ts
- `CustomDatePickerProps` --references--> `Locale`  [EXTRACTED]
  src/components/CustomDatePicker.tsx → src/lib/locale.ts
- `DedicatedPhotoRouteComponent()` --calls--> `DedicatedPhotoView()`  [EXTRACTED]
  src/routes/$discipline.$specialty.$project.$photoId.tsx → src/components/DedicatedPhotoView.tsx
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `ProjectManagementProject()` --calls--> `ProjectManagementWorkspace()`  [EXTRACTED]
  src/routes/vault.project-management.projects.$projectId.tsx → src/components/vault/ProjectManagementWorkspace.tsx

## Import Cycles
- None detected.

## Communities (71 total, 10 thin omitted)

### Community 1 - "site-content.ts"
Cohesion: 0.17
Nodes (15): AboutMilestonesEditor(), AboutSkillsEditor(), getAboutEditorialSeedFields(), aboutMilestones(), categories, legacy, sortMilestones(), validateMilestones() (+7 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "vault.assets-delivery.tsx"
Cohesion: 0.15
Nodes (21): adminEndpoint, Brand, Card, colorCodes(), Format, handleDelivery(), page(), scriptHash (+13 more)

### Community 4 - "vault.pages.tsx"
Cohesion: 0.19
Nodes (18): react, UI_TYPE_LIST, ArrangeTile, Item, Thumbnail, VaultVideoPreview(), CloudUploadResult, publishInlineMedia() (+10 more)

### Community 5 - "site-content.ts"
Cohesion: 0.19
Nodes (15): Milestone, defaults, Skill, skillRatings, validateSkills(), isLocalized(), Localized, previousLandingCopy (+7 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "vault.tsx"
Cohesion: 0.20
Nodes (11): @tanstack/react-query@^5.101.1, @tanstack/react-query, Logo(), requestResource(), resourcesQuery(), SearchResults, supabase, Resources() (+3 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (70): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+62 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (34): ABOUT_EDITORIAL_FIELDS, CATEGORY, CATEGORY_FILTERS, createDefaultFilters(), editableAboutIds, FILTER_OPTIONS, FilterKey, Localized (+26 more)

### Community 10 - "uploadToCloudStorage"
Cohesion: 0.27
Nodes (6): processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile(), resizeCanvas(), SizedMediaResult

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
Nodes (37): dependencies, @aws-sdk/client-s3@^3.1190.0, @aws-sdk/lib-storage@^3.1190.0, clsx@^2.1.1, html-to-image@^1.11.13, lucide-react@^0.575.0, mediabunny@^1.66.6, pdfjs-dist@^5.7.284 (+29 more)

### Community 15 - "@tanstack/react-router"
Cohesion: 0.07
Nodes (22): @tanstack/react-router, serveDelivery(), Route, Route, Route, Route, Route, Route (+14 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "ref_node_assert"
Cohesion: 0.12
Nodes (9): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs(), a, b, c, browser() (+1 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "delivery-store.server.ts"
Cohesion: 0.12
Nodes (28): logo, send(), attempts, brands(), check(), commit(), attach(), derive (+20 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "photo-inventory.ts"
Cohesion: 0.10
Nodes (30): codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), PHOTO_INVENTORY, PhotoInventoryItem (+22 more)

### Community 25 - "api.contact.ts"
Cohesion: 0.39
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 26 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.06
Nodes (79): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+71 more)

### Community 27 - "lucide-react"
Cohesion: 0.15
Nodes (23): motion@^12.42.2, motion, ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES (+15 more)

### Community 28 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.20
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.18
Nodes (8): coverSources(), coverTileImage(), previews, DisciplineCard, DISCIPLINES, Discipline, echoPrimeVideos, resolveKnownAssetStem()

### Community 31 - "local-media-db.ts"
Cohesion: 0.17
Nodes (19): CoverTile(), CoverTileProps, GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScrollProps, deleteMediaBlob() (+11 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile()

### Community 34 - "dedicated-photo.ts"
Cohesion: 0.22
Nodes (32): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), formatSlugLabel(), looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader() (+24 more)

### Community 35 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "vault.media.tsx"
Cohesion: 0.25
Nodes (12): echoPrimePoster(), ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), resolveMediaTitle() (+4 more)

### Community 38 - "ref_node_fs"
Cohesion: 0.08
Nodes (16): EXTS, files, oversized, ROOTS, walk(), all, EXTS, files (+8 more)

### Community 39 - "InvoiceManager.tsx"
Cohesion: 0.18
Nodes (15): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), PrivateVaultData, PrivateVaultSnapshot, loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken() (+7 more)

### Community 40 - "deploy.sh"
Cohesion: 0.73
Nodes (5): activate(), as_builder(), probe(), deploy.sh script, tip()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "published-store.ts"
Cohesion: 0.21
Nodes (22): save(), PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, commitSnapshot(), validateSnapshot(), discardPendingContentSave() (+14 more)

### Community 43 - "locale.ts"
Cohesion: 0.06
Nodes (70): @tanstack/react-start, BackToTop(), BlogCover(), consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath() (+62 more)

### Community 44 - "cn"
Cohesion: 0.07
Nodes (39): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), HoverFooter() (+31 more)

### Community 45 - "PairedBoxesEditor.tsx"
Cohesion: 0.60
Nodes (4): PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs()

### Community 47 - "ArrangeMedia"
Cohesion: 0.67
Nodes (6): ArrangeMedia(), cleanup(), drag(), drop(), highlight(), paint()

### Community 49 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite, vite (+5 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.19
Nodes (11): jspdf@^4.2.1, jspdf, PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64() (+3 more)

### Community 51 - "vault.blog.tsx"
Cohesion: 0.13
Nodes (21): lucide-react, BlogBlocksEditor(), Props, VaultDeleteButton(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory (+13 more)

### Community 52 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 53 - "project-management.server.ts"
Cohesion: 0.06
Nodes (116): studioDatabase(), readInvoiceArchive(), authorized(), headers, json(), RequestContext, csv(), Diagram (+108 more)

### Community 59 - "BinaryBannerCanvas.tsx"
Cohesion: 0.36
Nodes (6): BinaryBannerCanvas(), Cell, digitAtlas(), drawShape(), GRID_SHADES, smooth()

### Community 61 - "api.blob-media.ts"
Cohesion: 0.70
Nodes (3): readObject(), videoReadRange(), Route

### Community 62 - "ref_node_assert"
Cohesion: 0.20
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "check-published-connectivity.mjs"
Cohesion: 0.18
Nodes (8): codes, { content, revision }, hidden, locations, media, pages, routes, sitemap

### Community 67 - "$discipline.$specialty.index.tsx"
Cohesion: 0.09
Nodes (57): DedicatedPhotoView(), NotFoundPage(), PublishedPageLoading(), HiddenPageNotice(), HiddenPageNoticeProps, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition (+49 more)

### Community 73 - "eslint.config.js"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0, typescript@^5.8.3 (+7 more)

### Community 79 - "__root.tsx"
Cohesion: 0.11
Nodes (18): LanguageSwitch(), nearestEdge(), getPublishedHydrationSnapshot(), requestSnapshot(), CloseIcon(), ErrorComponent(), Header(), HoverFooter (+10 more)

### Community 80 - "DedicatedPhotoView.tsx"
Cohesion: 0.15
Nodes (19): dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, MediaUsageLink(), projectBackButtonClass, projectBackButtonMobileClass (+11 more)

### Community 84 - "requireVaultAdmin"
Cohesion: 0.18
Nodes (14): saveInvoiceArchive(), validatePrivateData(), readPublishedContent(), SITE_CONTENT_KEY, uploadMedia(), requireVaultAdmin(), Route, headers (+6 more)

### Community 86 - "vault-store.ts"
Cohesion: 0.12
Nodes (43): DisciplinesMarquee(), applyGalleryOrder(), galleryKey(), extFromMediaSrc(), managedMediaPath(), getPublishedArray(), isContentReady(), getDeletedProjectIds() (+35 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `site-content.ts`, `vault.assets-delivery.tsx`, `vault.pages.tsx`, `vault.tsx`, `about.tsx`, `package.json`, `delivery-store.server.ts`, `photo-inventory.ts`, `api.contact.ts`, `ProjectManagementWorkspace.tsx`, `lucide-react`, `local-media-db.ts`, `dedicated-photo.ts`, `vault.media.tsx`, `InvoiceManager.tsx`, `locale.ts`, `cn`, `brand-discovery.tsx`, `vault.blog.tsx`, `api.project-management.ts`, `project-management.server.ts`, `api.blob-media.ts`, `vault.project-management.projects.$projectId.tsx`, `$discipline.$specialty.index.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`, `requireVaultAdmin`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `vault.pages.tsx` to `site-content.ts`, `vault.assets-delivery.tsx`, `vault.tsx`, `about.tsx`, `package.json`, `photo-inventory.ts`, `ProjectManagementWorkspace.tsx`, `lucide-react`, `disciplines.ts`, `local-media-db.ts`, `expandable-gallery.tsx`, `vault.media.tsx`, `InvoiceManager.tsx`, `published-store.ts`, `locale.ts`, `cn`, `PairedBoxesEditor.tsx`, `brand-discovery.tsx`, `vault.blog.tsx`, `BinaryBannerCanvas.tsx`, `$discipline.$specialty.index.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `vault.blog.tsx` to `$discipline.$specialty.index.tsx`, `expandable-gallery.tsx`, `vault.pages.tsx`, `vault.assets-delivery.tsx`, `InvoiceManager.tsx`, `vault.tsx`, `about.tsx`, `vault.media.tsx`, `locale.ts`, `cn`, `PairedBoxesEditor.tsx`, `package.json`, `__root.tsx`, `DedicatedPhotoView.tsx`, `brand-discovery.tsx`, `ProjectManagementWorkspace.tsx`, `lucide-react`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `vault.assets-delivery.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1452991452991453 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._