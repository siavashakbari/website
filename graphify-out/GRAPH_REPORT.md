# Graph Report - Creative Showcase Studio  (2026-12-16)

## Corpus Check
- 209 files · ~250,404 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1865 nodes · 4902 edges · 89 communities (74 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 52 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7ff9e008`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- lucide-react
- 20261208000100_studio.sql
- media-sizing.ts
- vault.site-content.tsx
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
- $discipline.$specialty.$project.index.tsx
- audit-cross-system.mjs
- project-management.server.ts
- compilerOptions
- components.json
- published-store.ts
- test-all-routes-live.mjs
- AdaptiveThumb.tsx
- ping
- package.json
- vite.config.ts
- vault.pages.tsx
- lucide-react
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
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
- compress-images.mjs
- ProjectManagementInputError
- cn
- migrate-bilingual-content.mjs
- 20261112_vault_content.sql
- vault.blog.tsx
- $discipline.$specialty.index.tsx
- brand-discovery.tsx
- resources-telegram.server.ts
- @tanstack/react-router
- project-management-telegram.server.ts
- 20261208000300_studio_invoice_archive.sql
- @tanstack/react-router
- project-management-export.server.ts
- ref_node_assert
- check-published-connectivity.mjs
- readPublishedSiteContent
- UI04_VideoShowcase.tsx
- ref_node_crypto
- buildMediaLiveDetailUrl
- LogoHoverEffect.tsx
- api.contact.ts
- admin.index.tsx
- UI04_VideoShowcase.tsx
- expandable-gallery.tsx
- eslint.config.js
- seo.ts
- vault.tsx
- taxonomy.ts
- PairedBoxesEditor.tsx
- project-management-api.server.ts
- __root.tsx
- vault.project-management.projects.$projectId.tsx
- UI02_HorizontalScroll.tsx
- mediabunny
- @supabase/postgrest-js
- api.blob-media.ts
- SelectedWork
- vault-store.ts
- @radix-ui/react-dropdown-menu
- devDependencies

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
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `notifyProjectManagementTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `receiveProjectManagementTelegram()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (89 total, 15 thin omitted)

### Community 1 - "lucide-react"
Cohesion: 0.16
Nodes (11): BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection, DEFAULT_AUTHOR (+3 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "media-sizing.ts"
Cohesion: 0.24
Nodes (7): uploadBlogMedia(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile(), resizeCanvas(), SizedMediaResult

### Community 4 - "vault.site-content.tsx"
Cohesion: 0.16
Nodes (16): AboutMilestonesEditor(), AboutSkillsEditor(), getAboutEditorialSeedFields(), aboutMilestones(), categories, legacy, sortMilestones(), validateMilestones() (+8 more)

### Community 5 - "requireVaultAdmin"
Cohesion: 0.20
Nodes (11): saveInvoiceArchive(), validatePrivateData(), client, deleteObjects(), uploadMedia(), requireVaultAdmin(), Route, Route (+3 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.03
Nodes (5): COUPLED_LOGO_PAIRS, CoupledOption, CoupledPair, MOODBOARD_GRID_IMAGES, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.07
Nodes (70): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+62 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (68): Route, Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute (+60 more)

### Community 9 - "about.tsx"
Cohesion: 0.08
Nodes (19): ABOUT_EDITORIAL_FIELDS, CATEGORY, CATEGORY_FILTERS, editableAboutIds, FILTER_OPTIONS, FilterKey, Localized, CategoryKey (+11 more)

### Community 10 - "inventory-assets.ts"
Cohesion: 0.28
Nodes (8): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile(), resolveKnownAssetStem()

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
Cohesion: 0.09
Nodes (23): dependencies, @aws-sdk/lib-storage@^3.1190.0, clsx@^2.1.1, jspdf@^4.2.1, lucide-react@^0.575.0, motion@^12.42.2, react@^19.2.0, tailwind-merge@^3.5.0 (+15 more)

### Community 15 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.13
Nodes (36): NotFoundPage(), HiddenPageNotice(), UITypeCode, PageHeader(), projectBackButtonClass, projectBackButtonMobileClass, UI01_VerticalScroll(), UI03_EqualCardsGrid() (+28 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "project-management.server.ts"
Cohesion: 0.13
Nodes (25): studioDatabase(), readInvoiceArchive(), cents(), Client, decimal(), Entry, financeTotals(), FlowNode (+17 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "published-store.ts"
Cohesion: 0.10
Nodes (42): PublishedPageLoading(), LiquidWaveSpinner(), PublishStatus(), BlobContentSnapshot, readPublishedContent(), savePublishedContent(), collections, notifyIndexNow() (+34 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "AdaptiveThumb.tsx"
Cohesion: 0.19
Nodes (13): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), assetStemFromSrc() (+5 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.13
Nodes (14): @aws-sdk/client-s3@^3.1190.0, html-to-image@^1.11.13, react-dom@^19.2.0, @supabase/supabase-js@^2.117.2, @tailwindcss/vite@^4.2.1, name, private, sideEffects (+6 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.20
Nodes (7): nitro@3.0.260603-beta, vite@^8.0.16, nitro, vite, projectRoot, WATCH_ROOT_FILES, WATCH_TOP

### Community 26 - "vault.pages.tsx"
Cohesion: 0.23
Nodes (13): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeDefinition, CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), requireVaultToken() (+5 more)

### Community 27 - "lucide-react"
Cohesion: 0.16
Nodes (20): lucide-react, motion, ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES (+12 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.20
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.16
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

### Community 33 - "site-content.ts"
Cohesion: 0.18
Nodes (14): Milestone, defaults, Skill, skillRatings, validateSkills(), contentStorage, isLocalized(), Localized (+6 more)

### Community 34 - "studio-store.ts"
Cohesion: 0.14
Nodes (41): getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), projects, buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), formatSlugLabel() (+33 more)

### Community 35 - "locale.ts"
Cohesion: 0.15
Nodes (23): consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState, requestLocales (+15 more)

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "@tanstack/react-router"
Cohesion: 0.08
Nodes (14): Route, Route, Route, Route, Route, Route, Route, Route (+6 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "InvoiceManager.tsx"
Cohesion: 0.18
Nodes (14): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), PrivateVaultData, PrivateVaultSnapshot, loadPrivateVaultContent(), savePrivateVaultContent(), InvoiceRoute() (+6 more)

### Community 40 - "deploy.sh"
Cohesion: 0.73
Nodes (5): activate(), as_builder(), probe(), deploy.sh script, tip()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "ProjectManagementInputError"
Cohesion: 0.44
Nodes (17): projectManagementWrite(), save(), saveProjectManagementAsset(), stagePayment(), table(), taskMutation(), validatePayment(), amount() (+9 more)

### Community 44 - "cn"
Cohesion: 0.15
Nodes (17): DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent (+9 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.73
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 47 - "vault.blog.tsx"
Cohesion: 0.26
Nodes (14): BlogBlocksEditor(), Props, VaultDeleteButton(), blogMediaUrls(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup() (+6 more)

### Community 49 - "$discipline.$specialty.index.tsx"
Cohesion: 0.23
Nodes (28): dedicatedPhotoHead(), resolveInventoryImage(), currentLocale(), localizedText(), getPublishedArray(), pageHead(), getDeletedProjectIds(), getStudioProjects() (+20 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.31
Nodes (6): PEYDA_BASE64, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 51 - "resources-telegram.server.ts"
Cohesion: 0.19
Nodes (22): ProjectManagementDb, result(), Resource, resourceLimits, deleteResource(), resourceDescription(), resourceName(), resourceTags() (+14 more)

### Community 52 - "@tanstack/react-router"
Cohesion: 0.19
Nodes (17): dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, DedicatedPhotoView(), MediaUsageLink(), trackCommissionInquiryFromAsset() (+9 more)

### Community 53 - "project-management-telegram.server.ts"
Cohesion: 0.17
Nodes (26): signProjectManagementExport(), nextWeekday(), getSettings(), botApi(), botKeyboard, BotResponse, completeButton(), configuredBotId() (+18 more)

### Community 59 - "@tanstack/react-router"
Cohesion: 0.14
Nodes (19): react, @tanstack/react-router, BinaryBannerCanvas(), Cell, digitAtlas(), drawShape(), GRID_SHADES, smooth() (+11 more)

### Community 61 - "project-management-export.server.ts"
Cohesion: 0.14
Nodes (28): Diagram, escapeHtml(), ExportFormat, ExportMode, exportSignature(), flowHtml(), flowPdf(), flowReport() (+20 more)

### Community 62 - "ref_node_assert"
Cohesion: 0.11
Nodes (9): browser(), blog, blogs, media, pages, photo, project, site (+1 more)

### Community 63 - "check-published-connectivity.mjs"
Cohesion: 0.18
Nodes (8): codes, { content, revision }, hidden, locations, media, pages, routes, sitemap

### Community 64 - "readPublishedSiteContent"
Cohesion: 0.27
Nodes (12): createDefaultFilters(), readPublishedSiteContent(), siteLocalized(), AboutPage(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection() (+4 more)

### Community 65 - "UI04_VideoShowcase.tsx"
Cohesion: 0.31
Nodes (11): deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl(), objectUrlCache, openBlobDb(), resolveImmediateMediaSrc(), useResolvedMediaSrc() (+3 more)

### Community 67 - "buildMediaLiveDetailUrl"
Cohesion: 0.15
Nodes (14): codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap, stemMap (+6 more)

### Community 68 - "LogoHoverEffect.tsx"
Cohesion: 0.33
Nodes (7): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), FooterBackgroundGradient(), HoverFooter

### Community 69 - "api.contact.ts"
Cohesion: 0.33
Nodes (9): takeRateLimit(), limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload (+1 more)

### Community 71 - "UI04_VideoShowcase.tsx"
Cohesion: 0.29
Nodes (12): UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard(), VideoShowcaseItem, metaFromSrc(), resolveVideoPoster(), VaultMediaItem, videoDetails() (+4 more)

### Community 72 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 73 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 74 - "seo.ts"
Cohesion: 0.13
Nodes (33): @tanstack/react-start@^1.169.4, @tanstack/react-start, BackToTop(), BlogCover(), Locale, absoluteUrl(), getSiteUrl(), jsonLdScript() (+25 more)

### Community 75 - "vault.tsx"
Cohesion: 0.31
Nodes (5): Logo(), supabase, Route, VaultLayout(), VaultSession

### Community 76 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 77 - "PairedBoxesEditor.tsx"
Cohesion: 0.39
Nodes (6): PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs()

### Community 78 - "project-management-api.server.ts"
Cohesion: 0.33
Nodes (6): authorized(), headers, json(), RequestContext, csv(), Table

### Community 79 - "__root.tsx"
Cohesion: 0.15
Nodes (13): LanguageSwitch(), nearestEdge(), useLocale(), CloseIcon(), ErrorComponent(), Header(), isDisciplinePath(), MenuIcon() (+5 more)

### Community 81 - "UI02_HorizontalScroll.tsx"
Cohesion: 0.36
Nodes (7): GalleryMediaItem, UI01_VerticalScrollProps, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps

### Community 84 - "api.blob-media.ts"
Cohesion: 0.70
Nodes (3): readObject(), videoReadRange(), Route

### Community 85 - "SelectedWork"
Cohesion: 0.70
Nodes (5): SelectedWork(), WorkImage(), WorkLink(), WorkMetadata(), WorkOrbit()

### Community 86 - "vault-store.ts"
Cohesion: 0.16
Nodes (33): echoPrimePoster(), extFromMediaSrc(), ManagedMedia, managedMediaFromUrl(), managedMediaPath(), resolveMediaTitle(), addDeletedKeys(), buildAssignedRoute() (+25 more)

### Community 88 - "devDependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0, typescript@^5.8.3 (+9 more)

## Knowledge Gaps
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `vault.site-content.tsx`, `requireVaultAdmin`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `published-store.ts`, `package.json`, `vault.pages.tsx`, `lucide-react`, `api.project-management.ts`, `studio-store.ts`, `locale.ts`, `@tanstack/react-router`, `InvoiceManager.tsx`, `vault.blog.tsx`, `brand-discovery.tsx`, `resources-telegram.server.ts`, `@tanstack/react-router`, `project-management-telegram.server.ts`, `project-management-export.server.ts`, `api.contact.ts`, `admin.index.tsx`, `seo.ts`, `vault.tsx`, `__root.tsx`, `vault.project-management.projects.$projectId.tsx`, `UI02_HorizontalScroll.tsx`, `api.blob-media.ts`, `vault-store.ts`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `@tanstack/react-router` to `vault.site-content.tsx`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `package.json`, `$discipline.$specialty.$project.index.tsx`, `published-store.ts`, `AdaptiveThumb.tsx`, `package.json`, `vault.pages.tsx`, `lucide-react`, `studio-store.ts`, `InvoiceManager.tsx`, `cn`, `vault.blog.tsx`, `brand-discovery.tsx`, `@tanstack/react-router`, `UI04_VideoShowcase.tsx`, `LogoHoverEffect.tsx`, `UI04_VideoShowcase.tsx`, `expandable-gallery.tsx`, `seo.ts`, `vault.tsx`, `PairedBoxesEditor.tsx`, `__root.tsx`, `UI02_HorizontalScroll.tsx`, `vault-store.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Why does `localizedText()` connect `$discipline.$specialty.index.tsx` to `readPublishedSiteContent`, `site-content.ts`, `studio-store.ts`, `locale.ts`, `UI04_VideoShowcase.tsx`, `lucide-react`, `about.tsx`, `seo.ts`, `PairedBoxesEditor.tsx`, `$discipline.$specialty.$project.index.tsx`, `__root.tsx`, `@tanstack/react-router`, `@tanstack/react-router`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Should `ProjectManagementWorkspace.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0669753086419753 - nodes in this community are weakly interconnected._