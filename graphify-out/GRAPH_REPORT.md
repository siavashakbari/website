# Graph Report - Creative Showcase Studio  (2026-12-16)

## Corpus Check
- 221 files · ~253,849 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1956 nodes · 5133 edges · 82 communities (71 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cb94379b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- vault.site-content.tsx
- 20261208000100_studio.sql
- media-sizing.ts
- project-management-export.server.ts
- sitemap[.]xml.ts
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- CoverTile.tsx
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- package.json
- $discipline.$specialty.$project.index.tsx
- audit-cross-system.mjs
- ref_node_assert
- compilerOptions
- components.json
- published-seo.server.ts
- test-all-routes-live.mjs
- delivery-store.server.ts
- ping
- buildMediaLiveDetailUrl
- project-management-telegram.server.ts
- project-management.server.ts
- lucide-react
- vault.resources.tsx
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
- published-store.ts
- start.ts
- cn
- vault.assets-delivery.tsx
- 20261112_vault_content.sql
- vault.media.tsx
- react
- brand-discovery.tsx
- blog-posts.ts
- api.private-content.ts
- ProjectManagementInputError
- 20261208000300_studio_invoice_archive.sql
- BinaryBannerCanvas.tsx
- seo.ts
- ref_node_assert
- check-published-connectivity.mjs
- api.contact.ts
- local-media-db.ts
- package.json
- $discipline.$specialty.index.tsx
- ArrangeMedia
- ui-types/index.ts
- FlowViewport
- managed-media.ts
- api.blob-media.ts
- eslint.config.js
- ref_node_crypto
- @types/react@^19.2.0
- vault.pages.tsx
- __root.tsx
- DedicatedPhotoView.tsx
- storage.server.ts
- vault-store.ts
- vite.config.ts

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
- `browserSnapshot()` --calls--> `isContentReady()`  [EXTRACTED]
  src/lib/vault-store.ts → src/lib/published-store.ts
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `notifyProjectManagementTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `receiveProjectManagementTelegram()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (82 total, 11 thin omitted)

### Community 1 - "vault.site-content.tsx"
Cohesion: 0.16
Nodes (16): AboutMilestonesEditor(), AboutSkillsEditor(), getAboutEditorialSeedFields(), aboutMilestones(), categories, legacy, sortMilestones(), validateMilestones() (+8 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "media-sizing.ts"
Cohesion: 0.24
Nodes (7): uploadBlogMedia(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile(), resizeCanvas(), SizedMediaResult

### Community 4 - "project-management-export.server.ts"
Cohesion: 0.10
Nodes (34): authorized(), headers, json(), RequestContext, csv(), Diagram, escapeHtml(), ExportFormat (+26 more)

### Community 5 - "sitemap[.]xml.ts"
Cohesion: 0.26
Nodes (13): CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale, publicAssetUrl(), seoDate(), seoLocales(), videoWatchMetadata() (+5 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.10
Nodes (54): EditProps, FlowRecordInspector(), TransactionEdit(), Item, ProjectFlow(), saveLink(), select(), button (+46 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (67): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+59 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (34): ABOUT_EDITORIAL_FIELDS, CATEGORY, CATEGORY_FILTERS, createDefaultFilters(), editableAboutIds, FILTER_OPTIONS, FilterKey, Localized (+26 more)

### Community 10 - "CoverTile.tsx"
Cohesion: 0.40
Nodes (4): CoverTile(), CoverTileProps, EqualCardItem, UI03_EqualCardsGridProps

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
Nodes (26): dependencies, @aws-sdk/lib-storage@^3.1190.0, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0 (+18 more)

### Community 15 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.19
Nodes (35): DisciplinesMarquee(), dedicatedPhotoHead(), resolveInventoryImage(), currentLocale(), localizedText(), isContentReady(), pageHead(), getDeletedProjectIds() (+27 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.12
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

### Community 20 - "published-seo.server.ts"
Cohesion: 0.20
Nodes (17): BlobContentSnapshot, readPublishedContent(), savePublishedContent(), collections, notifyIndexNow(), preparePublishedSeo(), RecordData, records() (+9 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.15
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "delivery-store.server.ts"
Cohesion: 0.15
Nodes (25): logo, send(), page(), serveDelivery(), attempts, brands(), check(), current() (+17 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "buildMediaLiveDetailUrl"
Cohesion: 0.12
Nodes (25): NotFoundPage(), codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), PhotoInventoryItem (+17 more)

### Community 25 - "project-management-telegram.server.ts"
Cohesion: 0.15
Nodes (28): nextWeekday(), getSettings(), projectTasks(), takeRateLimit(), botApi(), botKeyboard, BotResponse, completeButton() (+20 more)

### Community 26 - "project-management.server.ts"
Cohesion: 0.16
Nodes (22): readInvoiceArchive(), cents(), Client, decimal(), Entry, financeTotals(), FlowNode, InboxItem (+14 more)

### Community 27 - "lucide-react"
Cohesion: 0.23
Nodes (17): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), SITE_TITLE_DEFAULT, readSiteContent(), SITE_SEED, siteField() (+9 more)

### Community 28 - "vault.resources.tsx"
Cohesion: 0.15
Nodes (16): @tanstack/react-query, Logo(), primary, requestResource(), resourcesQuery(), SearchResults, Resource, resourceLimits (+8 more)

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "DisciplinesMarquee.tsx"
Cohesion: 0.07
Nodes (31): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), coverSources() (+23 more)

### Community 31 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "site-content.ts"
Cohesion: 0.16
Nodes (18): Milestone, defaults, Skill, skillRatings, validateSkills(), contentStorage, isLocalized(), Localized (+10 more)

### Community 34 - "studio-store.ts"
Cohesion: 0.11
Nodes (44): PHOTO_INVENTORY, projects, buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), formatSlugLabel(), resolveDedicatedPhotoLoader(), SiblingNavTarget (+36 more)

### Community 35 - "locale.ts"
Cohesion: 0.22
Nodes (13): LanguageSwitch(), DEFAULT_LOCALE, detectedScript(), localeFromPath(), LocaleState, requestLocales, withRequestLocale(), stripLocale() (+5 more)

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "@tanstack/react-router"
Cohesion: 0.08
Nodes (21): @tanstack/react-router, HiddenPageNoticeProps, Route, Route, Route, Route, Route, Route (+13 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.09
Nodes (16): EXTS, files, oversized, ROOTS, walk(), all, EXTS, files (+8 more)

### Community 39 - "InvoiceManager.tsx"
Cohesion: 0.17
Nodes (16): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), PrivateVaultData, PrivateVaultSnapshot, validatePrivateData(), loadPrivateVaultContent(), savePrivateVaultContent() (+8 more)

### Community 40 - "deploy.sh"
Cohesion: 0.73
Nodes (5): activate(), as_builder(), probe(), deploy.sh script, tip()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "published-store.ts"
Cohesion: 0.27
Nodes (17): PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, discardPendingContentSave(), flushContentSave(), getContentStatus(), hasPendingRecovery() (+9 more)

### Community 43 - "start.ts"
Cohesion: 0.18
Nodes (14): consumeLastCapturedError(), renderErrorPage(), isNonPublicPath(), loadRequestPublishedSnapshot(), withRequestPublishedSnapshot(), Register, fetch(), getServerEntry() (+6 more)

### Community 44 - "cn"
Cohesion: 0.08
Nodes (34): motion@^12.42.2, motion, HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem (+26 more)

### Community 45 - "vault.assets-delivery.tsx"
Cohesion: 0.21
Nodes (14): adminEndpoint, Brand, Card, Format, portal, BrandFields(), CardFields(), Delivery() (+6 more)

### Community 47 - "vault.media.tsx"
Cohesion: 0.30
Nodes (12): CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup() (+4 more)

### Community 49 - "react"
Cohesion: 0.28
Nodes (15): react, BackToTop(), BlogCover(), absoluteUrl(), getSiteUrl(), jsonLdScript(), siteJsonLd(), getBlogPostBySlug() (+7 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.23
Nodes (9): jspdf, PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL() (+1 more)

### Community 51 - "blog-posts.ts"
Cohesion: 0.13
Nodes (21): lucide-react, BlogBlocksEditor(), Props, VaultDeleteButton(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory (+13 more)

### Community 52 - "api.private-content.ts"
Cohesion: 0.60
Nodes (4): saveInvoiceArchive(), headers, json(), Route

### Community 53 - "ProjectManagementInputError"
Cohesion: 0.16
Nodes (40): studioDatabase(), getProject(), projectManagementWrite(), result(), save(), saveProjectManagementAsset(), stagePayment(), table() (+32 more)

### Community 59 - "BinaryBannerCanvas.tsx"
Cohesion: 0.36
Nodes (6): BinaryBannerCanvas(), Cell, digitAtlas(), drawShape(), GRID_SHADES, smooth()

### Community 61 - "seo.ts"
Cohesion: 0.18
Nodes (11): @tanstack/react-start@^1.169.4, @tanstack/react-start, OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, PageSeoInput, SITE_DESCRIPTION, SITE_NAME (+3 more)

### Community 62 - "ref_node_assert"
Cohesion: 0.20
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "check-published-connectivity.mjs"
Cohesion: 0.18
Nodes (8): codes, { content, revision }, hidden, locations, media, pages, routes, sitemap

### Community 64 - "api.contact.ts"
Cohesion: 0.36
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 65 - "local-media-db.ts"
Cohesion: 0.17
Nodes (23): UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard, VideoShowcaseItem, deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl() (+15 more)

### Community 66 - "package.json"
Cohesion: 0.12
Nodes (16): @aws-sdk/client-s3@^3.1190.0, mediabunny@^1.66.6, @tanstack/router-plugin@^1.168.18, prettier@^3.7.3, @types/node@^22.16.5, typescript@^5.8.3, name, private (+8 more)

### Community 67 - "$discipline.$specialty.index.tsx"
Cohesion: 0.13
Nodes (18): UITypeCode, applyGalleryOrder(), galleryKey(), subscribeToStudioStore(), FLAT_FIELDS, getDeletedVaultPageKeys(), computeInitialDisciplineState(), DisciplineMediaItem (+10 more)

### Community 68 - "ArrangeMedia"
Cohesion: 0.46
Nodes (8): ArrangeMedia(), cleanup(), drag(), drop(), highlight(), paint(), save(), waitForPublishedContentSave()

### Community 69 - "ui-types/index.ts"
Cohesion: 0.25
Nodes (9): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeDefinition, GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll() (+1 more)

### Community 70 - "FlowViewport"
Cohesion: 0.33
Nodes (7): FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter(), initialView, zoomLimit()

### Community 71 - "managed-media.ts"
Cohesion: 0.33
Nodes (6): echoPrimePoster(), ManagedMedia, managedMediaPath(), resolveMediaTitle(), filenameKeyFromSrc(), portfolioMediaKey()

### Community 72 - "api.blob-media.ts"
Cohesion: 0.70
Nodes (3): readObject(), videoReadRange(), Route

### Community 73 - "eslint.config.js"
Cohesion: 0.13
Nodes (19): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+11 more)

### Community 77 - "vault.pages.tsx"
Cohesion: 0.15
Nodes (22): PageHeaderProps, ArrangeTile, Item, Thumbnail, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs() (+14 more)

### Community 79 - "__root.tsx"
Cohesion: 0.13
Nodes (14): getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), CloseIcon(), ErrorComponent(), Header(), HoverFooter, isDisciplinePath() (+6 more)

### Community 80 - "DedicatedPhotoView.tsx"
Cohesion: 0.13
Nodes (28): dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, DedicatedPhotoView(), MediaUsageLink(), PublishedPageLoading() (+20 more)

### Community 84 - "storage.server.ts"
Cohesion: 0.28
Nodes (7): client, deleteObjects(), uploadMedia(), writeObject(), requireVaultAdmin(), Route, Route

### Community 86 - "vault-store.ts"
Cohesion: 0.19
Nodes (24): extFromMediaSrc(), getPublishedArray(), notifyStudioStoreUpdated(), addDeletedKeys(), browserSnapshot(), buildAssignedRoute(), buildDynamicMediaCode(), cleanSegment() (+16 more)

### Community 88 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite, vite (+5 more)

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `vault.site-content.tsx`, `project-management-export.server.ts`, `sitemap[.]xml.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `CoverTile.tsx`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `published-seo.server.ts`, `delivery-store.server.ts`, `buildMediaLiveDetailUrl`, `project-management-telegram.server.ts`, `lucide-react`, `vault.resources.tsx`, `DisciplinesMarquee.tsx`, `api.project-management.ts`, `studio-store.ts`, `locale.ts`, `InvoiceManager.tsx`, `vault.assets-delivery.tsx`, `vault.media.tsx`, `react`, `brand-discovery.tsx`, `blog-posts.ts`, `api.private-content.ts`, `ProjectManagementInputError`, `seo.ts`, `api.contact.ts`, `package.json`, `$discipline.$specialty.index.tsx`, `ui-types/index.ts`, `api.blob-media.ts`, `vault.pages.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`, `storage.server.ts`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `vault.site-content.tsx`, `sitemap[.]xml.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `CoverTile.tsx`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `buildMediaLiveDetailUrl`, `lucide-react`, `vault.resources.tsx`, `DisciplinesMarquee.tsx`, `locale.ts`, `InvoiceManager.tsx`, `published-store.ts`, `cn`, `vault.assets-delivery.tsx`, `vault.media.tsx`, `brand-discovery.tsx`, `blog-posts.ts`, `BinaryBannerCanvas.tsx`, `local-media-db.ts`, `package.json`, `$discipline.$specialty.index.tsx`, `ui-types/index.ts`, `FlowViewport`, `vault.pages.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `blog-posts.ts` to `sitemap[.]xml.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `buildMediaLiveDetailUrl`, `lucide-react`, `vault.resources.tsx`, `@tanstack/react-router`, `InvoiceManager.tsx`, `cn`, `vault.assets-delivery.tsx`, `vault.media.tsx`, `react`, `brand-discovery.tsx`, `package.json`, `FlowViewport`, `vault.pages.tsx`, `__root.tsx`, `DedicatedPhotoView.tsx`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `project-management-export.server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09581646423751687 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._