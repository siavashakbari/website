# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 199 files · ~249,358 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1836 nodes · 4713 edges · 73 communities (63 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `33ceaa92`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- migrate-videos-to-vercel.mjs
- $discipline.index.tsx
- studio-store.ts
- published-store.ts
- ProjectManagementWorkspace.tsx
- visual-identity-assets.ts
- project-management-export.server.ts
- routeTree.gen.ts
- about.tsx
- project-management.server.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- resources-telegram.server.ts
- compilerOptions
- components.json
- DedicatedPhotoView.tsx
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
- vercel-private-content.server.ts
- recover-and-compress.mjs
- taxonomy.ts
- $discipline.$specialty.index.tsx
- eslint.config.js
- cn
- locale.ts
- grow-to-band.mjs
- ProjectManagementInputError
- projectManagementDb
- scripts
- compress-images.mjs
- api.project-management.ts
- AdaptiveThumb.tsx
- migrate-bilingual-content.mjs
- expandable-gallery.tsx
- test-published-sync.mjs
- vault.blog.tsx
- inventory-assets.ts
- brand-discovery.tsx
- withLocale
- project-management-telegram.server.ts
- telegram-api.server.ts
- @tanstack/react-router
- 20261112_vault_content.sql
- site-content.ts
- ref_node_assert
- motion
- portfolio-schema.ts
- LogoHoverEffect.tsx
- UI02_HorizontalScroll.tsx
- $discipline.$specialty.$project.index.tsx
- migrate-studio-invoices.mjs
- BinaryBannerCanvas.tsx
- morphing-text.tsx
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 62 edges
2. `useLocale()` - 54 edges
3. `localizedText()` - 49 edges
4. `react` - 48 edges
5. `FileRoutesByPath` - 47 edges
6. `normalizeProjectSlug()` - 37 edges
7. `getVaultPages()` - 36 edges
8. `ProjectManagementInputError` - 34 edges
9. `isContentReady()` - 34 edges
10. `withLocale()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `getCustomTaxonomy()` --calls--> `isContentReady()`  [EXTRACTED]
  src/lib/studio-store.ts → src/lib/published-store.ts
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts
- `ProjectManagementProject()` --calls--> `ProjectManagementWorkspace()`  [EXTRACTED]
  src/routes/vault.project-management.projects.$projectId.tsx → src/components/vault/ProjectManagementWorkspace.tsx

## Import Cycles
- None detected.

## Communities (73 total, 10 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.index.tsx"
Cohesion: 0.18
Nodes (35): DisciplineCircleMap(), resolveInventoryImage(), currentLocale(), localizedText(), getPublishedArray(), isContentReady(), getDeletedProjectIds(), getStudioProjects() (+27 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.07
Nodes (33): codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, slugifyValue(), slugMap, stemMap, contentStorage (+25 more)

### Community 4 - "published-store.ts"
Cohesion: 0.05
Nodes (57): SIGNATURE_DATA_URL, LanguageSwitch(), Logo(), AdminInvoicesView(), readLocalCollection(), trashButton, PublishStatus(), nearestEdge() (+49 more)

### Community 5 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.07
Nodes (68): lucide-react, react, EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel() (+60 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "project-management-export.server.ts"
Cohesion: 0.12
Nodes (25): authorized(), headers, json(), RequestContext, csv(), Diagram, escapeHtml(), ExportMode (+17 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (63): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+55 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (35): readPublishedSiteContent(), siteLocalized(), ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON (+27 more)

### Community 10 - "project-management.server.ts"
Cohesion: 0.15
Nodes (23): cents(), Client, decimal(), Entry, financeTotals(), FlowNode, InboxItem, InvoiceSummary (+15 more)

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
Nodes (28): dependencies, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0 (+20 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.12
Nodes (48): deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl(), listMediaBlobKeys(), objectUrlCache, openBlobDb(), resolveImmediateMediaSrc() (+40 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "resources-telegram.server.ts"
Cohesion: 0.18
Nodes (21): ProjectManagementDb, Resource, resourceLimits, deleteResource(), resourceDescription(), resourceName(), resourceTags(), saveResource() (+13 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "DedicatedPhotoView.tsx"
Cohesion: 0.18
Nodes (32): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), looksLikeMediaCode() (+24 more)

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
Cohesion: 0.23
Nodes (17): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), readSiteContent(), SITE_SEED, SiteField, siteField() (+9 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.20
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.20
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "vercel-private-content.server.ts"
Cohesion: 0.21
Nodes (16): @supabase/supabase-js@^2.117.2, @supabase/supabase-js, blobCredentials(), requireVaultAdmin(), invoiceDatabase(), readInvoiceArchive(), readVercelPrivateContent(), readWithEtag() (+8 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 34 - "$discipline.$specialty.index.tsx"
Cohesion: 0.13
Nodes (30): CoverTile(), CoverTileProps, ROOTS, coverTileImage(), DisciplinesMarquee(), NotFoundPage(), PublishedPageLoading(), LiquidWaveSpinner() (+22 more)

### Community 35 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 36 - "cn"
Cohesion: 0.25
Nodes (12): DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent (+4 more)

### Community 37 - "locale.ts"
Cohesion: 0.06
Nodes (48): @tanstack/react-start@^1.169.4, @tanstack/react-start, CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE (+40 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "ProjectManagementInputError"
Cohesion: 0.39
Nodes (17): exportSignature(), permitsProjectManagementExport(), projectManagementWrite(), stagePayment(), taskMutation(), validatePayment(), amount(), choice() (+9 more)

### Community 40 - "projectManagementDb"
Cohesion: 0.67
Nodes (4): projectManagementDb(), sameSecret(), Route, Route

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 44 - "AdaptiveThumb.tsx"
Cohesion: 0.18
Nodes (14): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), assetStemFromSrc() (+6 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.57
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 48 - "vault.blog.tsx"
Cohesion: 0.07
Nodes (40): mediabunny@^1.66.6, mediabunny, BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta (+32 more)

### Community 49 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile()

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.24
Nodes (9): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl() (+1 more)

### Community 51 - "withLocale"
Cohesion: 0.21
Nodes (20): BackToTop(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, pageHead() (+12 more)

### Community 53 - "project-management-telegram.server.ts"
Cohesion: 0.15
Nodes (36): ExportFormat, signProjectManagementExport(), nextAction(), nextWeekday(), openTask(), getProject(), getSettings(), projectManagementRows() (+28 more)

### Community 54 - "telegram-api.server.ts"
Cohesion: 0.39
Nodes (6): telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 55 - "@tanstack/react-router"
Cohesion: 0.08
Nodes (20): @tanstack/react-router, Route, Route, Route, Route, Route, Route, Route (+12 more)

### Community 59 - "site-content.ts"
Cohesion: 0.15
Nodes (16): validateMilestones(), defaults, Skill, skillRatings, validateSkills(), SITE_DESCRIPTION, SITE_TITLE_DEFAULT, appearanceSettings (+8 more)

### Community 62 - "ref_node_assert"
Cohesion: 0.12
Nodes (12): @vercel/blob@^2.4.0, @vercel/blob, [mode, directory], types, blog, blogs, media, pages (+4 more)

### Community 63 - "motion"
Cohesion: 0.25
Nodes (7): motion@^12.42.2, motion, LiquidWaveSpinnerProps, sizeClasses, formatTime(), VideoPlayer(), VideoPlayerProps

### Community 64 - "portfolio-schema.ts"
Cohesion: 0.15
Nodes (13): trackCommissionInquiryFromAsset(), trackCreditClick(), trackPortfolioAssetView(), Window, CreditEntry, DISCIPLINE_CODE_MAP, DISCIPLINE_QUICK_TAGS, DISCIPLINE_ROLE_MATRIX (+5 more)

### Community 66 - "LogoHoverEffect.tsx"
Cohesion: 0.39
Nodes (6): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), FooterBackgroundGradient()

### Community 68 - "UI02_HorizontalScroll.tsx"
Cohesion: 0.36
Nodes (7): GalleryMediaItem, UI01_VerticalScrollProps, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps

### Community 69 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.09
Nodes (33): DedicatedPhotoLoaderData, UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeaderProps, projectBackButtonClass, projectBackButtonMobileClass (+25 more)

### Community 70 - "migrate-studio-invoices.mjs"
Cohesion: 0.48
Nodes (5): blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

### Community 71 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 73 - "morphing-text.tsx"
Cohesion: 0.53
Nodes (5): MorphingText(), MorphingTextProps, SvgFilters(), Texts(), useMorphingText()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.index.tsx`, `published-store.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `dependencies`, `vault-store.ts`, `resources-telegram.server.ts`, `DedicatedPhotoView.tsx`, `vault.site-content.tsx`, `contact.tsx`, `vercel-private-content.server.ts`, `$discipline.$specialty.index.tsx`, `locale.ts`, `ProjectManagementInputError`, `projectManagementDb`, `api.project-management.ts`, `vault.blog.tsx`, `brand-discovery.tsx`, `withLocale`, `telegram-api.server.ts`, `UI02_HorizontalScroll.tsx`, `$discipline.$specialty.$project.index.tsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ProjectManagementWorkspace.tsx` to `$discipline.index.tsx`, `published-store.ts`, `about.tsx`, `dependencies`, `vault-store.ts`, `DedicatedPhotoView.tsx`, `vault.site-content.tsx`, `contact.tsx`, `$discipline.$specialty.index.tsx`, `cn`, `locale.ts`, `AdaptiveThumb.tsx`, `expandable-gallery.tsx`, `vault.blog.tsx`, `brand-discovery.tsx`, `withLocale`, `motion`, `LogoHoverEffect.tsx`, `UI02_HorizontalScroll.tsx`, `$discipline.$specialty.$project.index.tsx`, `BinaryBannerCanvas.tsx`, `morphing-text.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `studio-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07394957983193277 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `ref_node_assert` to `migrate-videos-to-vercel.mjs`, `locale.ts`, `migrate-studio-invoices.mjs`, `project-management.server.ts`, `dependencies`, `vault.blog.tsx`, `vercel-private-content.server.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `published-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05185185185185185 - nodes in this community are weakly interconnected._
- **Should `ProjectManagementWorkspace.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07043167802661474 - nodes in this community are weakly interconnected._