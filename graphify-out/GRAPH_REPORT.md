# Graph Report - Creative Showcase Studio  (2026-12-18)

## Corpus Check
- 222 files · ~255,453 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1968 nodes · 5199 edges · 76 communities (66 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c14dc293`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- site-content.ts
- 20261208000100_studio.sql
- resources-telegram.server.ts
- vault.pages.tsx
- site-content.ts
- visual-identity-assets.ts
- project-management.server.ts
- routeTree.gen.ts
- about.tsx
- project-management-export.server.ts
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
- ../src/lib/delivery-store.server.ts?restart
- ping
- photo-inventory.ts
- api.contact.ts
- ProjectManagementWorkspace.tsx
- lucide-react
- eslint.config.js
- extract-dominant-colors.mjs
- disciplines.ts
- @tanstack/react-router
- recover-and-compress.mjs
- ProjectManagementInputError
- $discipline.$specialty.index.tsx
- package.json
- 20261210000400_vault_resources.sql
- project-management-api.server.ts
- grow-to-band.mjs
- InvoiceManager.tsx
- deploy.sh
- scripts
- api.content.ts
- locale.ts
- cn
- about-editorial.ts
- 20261112_vault_content.sql
- compress-images.mjs
- vite.config.ts
- brand-discovery.tsx
- vault.media.tsx
- api.project-management.ts
- project-management-telegram.server.ts
- 20261208000300_studio_invoice_archive.sql
- BinaryBannerCanvas.tsx
- projectManagementDb
- ref_node_assert
- check-published-connectivity.mjs
- migrate-bilingual-content.mjs
- @tailwindcss/vite
- published-store.ts
- $discipline.$specialty.$project.index.tsx
- AdaptiveThumb.tsx
- expandable-gallery.tsx
- LogoHoverEffect.tsx
- ArrangeMedia
- eslint.config.js
- __root.tsx
- storage.server.ts
- vault-store.ts

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 68 edges
2. `useLocale()` - 56 edges
3. `FileRoutesByPath` - 53 edges
4. `localizedText()` - 53 edges
5. `react` - 52 edges
6. `../src/lib/delivery-store.server.ts?restart` - 37 edges
7. `normalizeProjectSlug()` - 36 edges
8. `withLocale()` - 36 edges
9. `currentLocale()` - 35 edges
10. `isContentReady()` - 35 edges

## Surprising Connections (you probably didn't know these)
- `send()` --calls--> `save()`  [EXTRACTED]
  scripts/test-assets-delivery.mjs → src/lib/delivery-store.server.ts
- `ProjectManagementProject()` --calls--> `ProjectManagementWorkspace()`  [EXTRACTED]
  src/routes/vault.project-management.projects.$projectId.tsx → src/components/vault/ProjectManagementWorkspace.tsx
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `VaultMediaView()` --indirect_call--> `subscribeToVaultStore()`  [INFERRED]
  src/routes/vault.media.tsx → src/lib/vault-store.ts

## Import Cycles
- None detected.

## Communities (76 total, 10 thin omitted)

### Community 1 - "site-content.ts"
Cohesion: 0.16
Nodes (16): AboutMilestonesEditor(), AboutSkillsEditor(), getAboutEditorialSeedFields(), aboutMilestones(), categories, CategoryKey, legacy, Milestone (+8 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "resources-telegram.server.ts"
Cohesion: 0.18
Nodes (20): studioDatabase(), ProjectManagementDb, deleteResource(), resourceDescription(), resourceName(), resourceTags(), saveResource(), searchResources() (+12 more)

### Community 4 - "vault.pages.tsx"
Cohesion: 0.11
Nodes (26): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeaderProps, ArrangeTile, Item, Thumbnail (+18 more)

### Community 5 - "site-content.ts"
Cohesion: 0.19
Nodes (15): validateMilestones(), defaults, Skill, skillRatings, validateSkills(), isLocalized(), Localized, previousLandingCopy (+7 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "project-management.server.ts"
Cohesion: 0.16
Nodes (22): cents(), Client, decimal(), Entry, FlowNode, InboxItem, InvoiceSummary, priorities (+14 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (71): Route, Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute (+63 more)

### Community 9 - "about.tsx"
Cohesion: 0.09
Nodes (26): createDefaultFilters(), AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY_ICON, COPY, durationCapsuleHeight(), easeOut, hasDurationCapsule() (+18 more)

### Community 10 - "project-management-export.server.ts"
Cohesion: 0.13
Nodes (17): readInvoiceArchive(), Diagram, escapeHtml(), ExportFormat, ExportMode, exportSignature(), flowHtml(), flowPdf() (+9 more)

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
Nodes (24): dependencies, @aws-sdk/client-s3@^3.1190.0, clsx@^2.1.1, html-to-image@^1.11.13, lucide-react@^0.575.0, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0 (+16 more)

### Community 15 - "@tanstack/react-router"
Cohesion: 0.06
Nodes (19): Route, Route, Route, Route, Route, Route, Route, Route (+11 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.12
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "ref_node_assert"
Cohesion: 0.14
Nodes (4): a, b, c, browser()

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
Cohesion: 0.15
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "../src/lib/delivery-store.server.ts?restart"
Cohesion: 0.07
Nodes (56): logo, send(), Logo(), adminEndpoint, Brand, Card, clientCards(), colorCodes() (+48 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "photo-inventory.ts"
Cohesion: 0.11
Nodes (53): codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), PHOTO_INVENTORY, PhotoInventoryItem (+45 more)

### Community 25 - "api.contact.ts"
Cohesion: 0.30
Nodes (11): takeRateLimit(), limitTelegramForm(), readPublicForm(), sendTelegram(), telegramMessageIds(), TelegramMessageRef, telegramRequest(), TelegramResult (+3 more)

### Community 26 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.06
Nodes (76): @tanstack/react-query, EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom() (+68 more)

### Community 27 - "lucide-react"
Cohesion: 0.20
Nodes (19): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), SITE_DESCRIPTION, SITE_TITLE_DEFAULT, readSiteContent(), SITE_SEED (+11 more)

### Community 28 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.18
Nodes (4): DisciplineCard, DISCIPLINES, Discipline, echoPrimeVideos

### Community 31 - "@tanstack/react-router"
Cohesion: 0.10
Nodes (32): @tanstack/react-router, CoverTile(), CoverTileProps, coverSources(), coverTileImage(), DisciplinesMarquee(), previews, HiddenPageNoticeProps (+24 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "ProjectManagementInputError"
Cohesion: 0.40
Nodes (20): getProject(), projectManagementWrite(), result(), save(), saveProjectManagementAsset(), stagePayment(), table(), taskMutation() (+12 more)

### Community 34 - "$discipline.$specialty.index.tsx"
Cohesion: 0.19
Nodes (25): resolveInventoryImage(), currentLocale(), isContentReady(), getDeletedProjectIds(), getStudioProjects(), browserSnapshot(), getDeletedVaultPageKeys(), isRouteOrAncestorHidden() (+17 more)

### Community 35 - "package.json"
Cohesion: 0.13
Nodes (14): @aws-sdk/lib-storage@^3.1190.0, pdfjs-dist@^5.7.284, @supabase/postgrest-js@^2.117.2, tailwind-merge@^3.5.0, tw-animate-css@^1.3.4, name, private, sideEffects (+6 more)

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "project-management-api.server.ts"
Cohesion: 0.20
Nodes (9): authorized(), headers, json(), RequestContext, csv(), readProjectManagementAsset(), Table, botApi() (+1 more)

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

### Community 42 - "api.content.ts"
Cohesion: 0.23
Nodes (14): BlobContentSnapshot, readPublishedContent(), savePublishedContent(), commitSnapshot(), ContentSnapshot, PUBLIC_CONTENT_KEYS, validateSnapshot(), PublishedSnapshot (+6 more)

### Community 43 - "locale.ts"
Cohesion: 0.06
Nodes (74): react, @tanstack/react-start, BackToTop(), BlogCover(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, dedicatedMediaPageClass (+66 more)

### Community 44 - "cn"
Cohesion: 0.18
Nodes (15): DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent (+7 more)

### Community 45 - "about-editorial.ts"
Cohesion: 0.22
Nodes (7): ABOUT_EDITORIAL_FIELDS, CATEGORY, CATEGORY_FILTERS, editableAboutIds, FILTER_OPTIONS, FilterKey, Localized

### Community 47 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 49 - "vite.config.ts"
Cohesion: 0.15
Nodes (7): EXTS, files, ROOT, walk(), projectRoot, WATCH_ROOT_FILES, WATCH_TOP

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.19
Nodes (11): jspdf@^4.2.1, jspdf, PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64() (+3 more)

### Community 51 - "vault.media.tsx"
Cohesion: 0.06
Nodes (55): mediabunny@^1.66.6, lucide-react, mediabunny, BlogBlocksEditor(), PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs() (+47 more)

### Community 52 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 53 - "project-management-telegram.server.ts"
Cohesion: 0.17
Nodes (30): projectReport(), signProjectManagementExport(), activeProject(), financeTotals(), localDay(), nextAction(), nextWeekday(), openTask() (+22 more)

### Community 59 - "BinaryBannerCanvas.tsx"
Cohesion: 0.36
Nodes (6): BinaryBannerCanvas(), Cell, digitAtlas(), drawShape(), GRID_SHADES, smooth()

### Community 61 - "projectManagementDb"
Cohesion: 0.57
Nodes (5): projectManagementDb, sameSecret(), webhookSecret(), Route, Route

### Community 62 - "ref_node_assert"
Cohesion: 0.20
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "check-published-connectivity.mjs"
Cohesion: 0.18
Nodes (8): codes, { content, revision }, hidden, locations, media, pages, routes, sitemap

### Community 64 - "migrate-bilingual-content.mjs"
Cohesion: 0.73
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 66 - "published-store.ts"
Cohesion: 0.25
Nodes (19): PublishedPageLoading(), LiquidWaveSpinner(), PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, discardPendingContentSave(), flushContentSave() (+11 more)

### Community 67 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.11
Nodes (43): DedicatedPhotoView(), MediaUsageLink(), NotFoundPage(), HiddenPageNotice(), PageHeader(), projectBackButtonClass, projectBackButtonMobileClass, UI01_VerticalScroll() (+35 more)

### Community 68 - "AdaptiveThumb.tsx"
Cohesion: 0.18
Nodes (15): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI01_VerticalScrollProps (+7 more)

### Community 69 - "expandable-gallery.tsx"
Cohesion: 0.15
Nodes (12): motion@^12.42.2, motion, COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT (+4 more)

### Community 70 - "LogoHoverEffect.tsx"
Cohesion: 0.39
Nodes (6): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), FooterBackgroundGradient()

### Community 71 - "ArrangeMedia"
Cohesion: 0.52
Nodes (7): ArrangeMedia(), cleanup(), drag(), drop(), highlight(), paint(), save()

### Community 73 - "eslint.config.js"
Cohesion: 0.10
Nodes (21): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, nitro@3.0.260603-beta, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0 (+13 more)

### Community 79 - "__root.tsx"
Cohesion: 0.12
Nodes (17): getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), CloseIcon(), ErrorComponent(), Header(), HoverFooter, isDisciplinePath() (+9 more)

### Community 84 - "storage.server.ts"
Cohesion: 0.20
Nodes (10): client, deleteObjects(), readObject(), uploadMedia(), writeObject(), requireVaultAdmin(), videoReadRange(), Route (+2 more)

### Community 86 - "vault-store.ts"
Cohesion: 0.15
Nodes (36): applyGalleryOrder(), galleryKey(), extFromMediaSrc(), managedMediaPath(), getPublishedArray(), notifyStudioStoreUpdated(), addDeletedKeys(), buildAssignedRoute() (+28 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `site-content.ts`, `resources-telegram.server.ts`, `vault.pages.tsx`, `routeTree.gen.ts`, `about.tsx`, `project-management-export.server.ts`, `package.json`, `@tanstack/react-router`, `../src/lib/delivery-store.server.ts?restart`, `photo-inventory.ts`, `api.contact.ts`, `ProjectManagementWorkspace.tsx`, `lucide-react`, `$discipline.$specialty.index.tsx`, `package.json`, `InvoiceManager.tsx`, `api.content.ts`, `locale.ts`, `brand-discovery.tsx`, `vault.media.tsx`, `api.project-management.ts`, `projectManagementDb`, `$discipline.$specialty.$project.index.tsx`, `AdaptiveThumb.tsx`, `__root.tsx`, `storage.server.ts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `locale.ts` to `site-content.ts`, `vault.pages.tsx`, `about.tsx`, `package.json`, `../src/lib/delivery-store.server.ts?restart`, `photo-inventory.ts`, `ProjectManagementWorkspace.tsx`, `lucide-react`, `@tanstack/react-router`, `$discipline.$specialty.index.tsx`, `package.json`, `InvoiceManager.tsx`, `cn`, `brand-discovery.tsx`, `vault.media.tsx`, `BinaryBannerCanvas.tsx`, `published-store.ts`, `$discipline.$specialty.$project.index.tsx`, `AdaptiveThumb.tsx`, `expandable-gallery.tsx`, `LogoHoverEffect.tsx`, `__root.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Why does `../src/lib/delivery-store.server.ts?restart` connect `../src/lib/delivery-store.server.ts?restart` to `project-management-export.server.ts`, `generate-sitemap.mjs`, `ref_node_assert`, `vite.config.ts`, `storage.server.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `vault.pages.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11491935483870967 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._