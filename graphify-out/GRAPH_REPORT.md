# Graph Report - Creative Showcase Studio  (2026-12-12)

## Corpus Check
- 199 files · ~247,702 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1821 nodes · 4702 edges · 73 communities (64 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01e678b6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- migrate-videos-to-vercel.mjs
- $discipline.index.tsx
- DedicatedPhotoView.tsx
- InvoiceManager.tsx
- published-store.ts
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- AdaptiveThumb.tsx
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- expandable-gallery.tsx
- compilerOptions
- components.json
- taxonomy.ts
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
- locale.ts
- grow-to-band.mjs
- vault.media.tsx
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
- vault.tsx
- site-content.ts
- LogoHoverEffect.tsx
- 20261112_vault_content.sql
- ref_node_assert
- vercel-private-content.server.ts
- vault.blog.tsx
- vault.media.tsx
- photo-inventory.ts
- react
- migrate-studio-invoices.mjs
- BinaryBannerCanvas.tsx
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 62 edges
2. `useLocale()` - 52 edges
3. `FileRoutesByPath` - 47 edges
4. `localizedText()` - 47 edges
5. `react` - 47 edges
6. `normalizeProjectSlug()` - 37 edges
7. `ProjectManagementInputError` - 34 edges
8. `currentLocale()` - 33 edges
9. `isContentReady()` - 33 edges
10. `getVaultPages()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `FileRoutesById` --references--> `Route`  [EXTRACTED]
  src/routeTree.gen.ts → src/routes/__root.tsx
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `RootComponent()` --indirect_call--> `startPublishedContentSync()`  [INFERRED]
  src/routes/__root.tsx → src/lib/published-store.ts
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (73 total, 9 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.index.tsx"
Cohesion: 0.19
Nodes (38): UITypeCode, resolveInventoryImage(), currentLocale(), localizedText(), getPublishedArray(), isContentReady(), getCanonicalProjectSlug(), getDeletedProjectIds() (+30 more)

### Community 3 - "DedicatedPhotoView.tsx"
Cohesion: 0.13
Nodes (33): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), resolveDedicatedPhotoLoader() (+25 more)

### Community 4 - "InvoiceManager.tsx"
Cohesion: 0.17
Nodes (15): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken(), PrivateVaultData, PrivateVaultSnapshot (+7 more)

### Community 5 - "published-store.ts"
Cohesion: 0.27
Nodes (17): PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, discardPendingContentSave(), flushContentSave(), getContentStatus(), hasPendingRecovery() (+9 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.07
Nodes (70): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+62 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (65): Route, Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute (+57 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (34): ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, createDefaultFilters() (+26 more)

### Community 10 - "AdaptiveThumb.tsx"
Cohesion: 0.18
Nodes (15): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI01_VerticalScrollProps (+7 more)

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
Nodes (20): dependencies, jspdf@^4.2.1, lucide-react@^0.575.0, mediabunny@^1.66.6, react@^19.2.0, react-dom@^19.2.0, @supabase/supabase-js@^2.117.2, tailwind-merge@^3.5.0 (+12 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.16
Nodes (30): resolveKnownAssetFile(), extFromMediaSrc(), vercelMediaPath(), resolveMediaTitle(), notifyStudioStoreUpdated(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode() (+22 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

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

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.12
Nodes (22): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones() (+14 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0, typescript@^5.8.3 (+7 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.12
Nodes (15): @tailwindcss/vite@^4.2.1, @tanstack/react-start@^1.169.4, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite (+7 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 27 - "contact.tsx"
Cohesion: 0.25
Nodes (16): ContactForm(), ContactFormValues, TOPICS, readSiteContent(), SITE_SEED, SiteField, siteField(), BehanceIcon() (+8 more)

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
Cohesion: 0.24
Nodes (16): @supabase/supabase-js, @vercel/blob, blobCredentials(), notifyIndexNow(), validateSnapshot(), requireVaultAdmin(), initializeVercelPublishedContent(), readSnapshotWithEtag() (+8 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "__root.tsx"
Cohesion: 0.14
Nodes (13): getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), CloseIcon(), Header(), HoverFooter, isDisciplinePath(), MenuIcon() (+5 more)

### Community 34 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.11
Nodes (37): CoverTile(), coverTileImage(), DisciplinesMarquee(), NotFoundPage(), PublishedPageLoading(), LiquidWaveSpinner(), HiddenPageNotice(), HiddenPageNoticeProps (+29 more)

### Community 35 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 36 - "package.json"
Cohesion: 0.15
Nodes (12): clsx@^2.1.1, html-to-image@^1.11.13, @radix-ui/react-dropdown-menu@^2.1.16, tw-animate-css@^1.3.4, name, private, sideEffects, type (+4 more)

### Community 37 - "locale.ts"
Cohesion: 0.07
Nodes (36): LanguageSwitch(), consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState (+28 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "vault.media.tsx"
Cohesion: 0.24
Nodes (16): CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup() (+8 more)

### Community 40 - "seo.ts"
Cohesion: 0.14
Nodes (13): CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale, OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH (+5 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "ref_node_fs"
Cohesion: 0.14
Nodes (3): [mode, directory], types, browser()

### Community 44 - "cn"
Cohesion: 0.14
Nodes (19): motion@^12.42.2, motion, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator (+11 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.57
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 47 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetStem()

### Community 48 - "vault.pages.tsx"
Cohesion: 0.16
Nodes (17): UI_TYPE_LIST, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), processImageFile(), ProcessMediaOptions, processMediaUpload() (+9 more)

### Community 49 - "@tanstack/react-router"
Cohesion: 0.07
Nodes (23): @tanstack/react-router, projectManagementHandlers, Route, Route, Route, Route, Route, Route (+15 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 51 - "withLocale"
Cohesion: 0.24
Nodes (20): BackToTop(), withLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript(), pageHead(), siteJsonLd(), getBlogPostBySlug() (+12 more)

### Community 52 - "api.contact.ts"
Cohesion: 0.36
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 53 - "project-management-telegram.server.ts"
Cohesion: 0.06
Nodes (122): authorized(), headers, json(), RequestContext, csv(), Diagram, escapeHtml(), ExportFormat (+114 more)

### Community 54 - "vault.tsx"
Cohesion: 0.31
Nodes (5): Logo(), supabase, Route, VaultLayout(), VaultSession

### Community 55 - "site-content.ts"
Cohesion: 0.24
Nodes (11): validateSkills(), contentStorage, isLocalized(), previousLandingCopy, publishSiteContent(), readPublishedSiteContent(), SITE_CONTENT_KEY, SiteLink (+3 more)

### Community 56 - "LogoHoverEffect.tsx"
Cohesion: 0.39
Nodes (6): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), FooterBackgroundGradient()

### Community 62 - "ref_node_assert"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "vercel-private-content.server.ts"
Cohesion: 0.36
Nodes (9): invoiceDatabase(), readVercelPrivateContent(), readWithEtag(), saveInvoiceArchive(), saveVercelPrivateContent(), validatePrivateData(), headers, json() (+1 more)

### Community 65 - "vault.blog.tsx"
Cohesion: 0.14
Nodes (21): lucide-react, BlogBlocksEditor(), Props, VaultDeleteButton(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory (+13 more)

### Community 66 - "vault.media.tsx"
Cohesion: 0.21
Nodes (11): PageHeaderProps, KeyValuePair, findDuplicateImageInProject(), sameImage(), sampleImage(), VaultMediaItem, VaultPageItem, SpecialtyRouteData (+3 more)

### Community 67 - "photo-inventory.ts"
Cohesion: 0.12
Nodes (24): DedicatedPhotoLoaderData, looksLikeMediaCode(), redirectToCanonicalPath(), codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug() (+16 more)

### Community 68 - "react"
Cohesion: 0.16
Nodes (20): react, CoverTileProps, GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScrollProps, UI04_VideoShowcaseProps (+12 more)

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

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.index.tsx`, `DedicatedPhotoView.tsx`, `InvoiceManager.tsx`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `AdaptiveThumb.tsx`, `dependencies`, `vault.site-content.tsx`, `contact.tsx`, `blobCredentials`, `__root.tsx`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `locale.ts`, `vault.media.tsx`, `vault.pages.tsx`, `brand-discovery.tsx`, `withLocale`, `api.contact.ts`, `project-management-telegram.server.ts`, `vault.tsx`, `vercel-private-content.server.ts`, `vault.blog.tsx`, `photo-inventory.ts`, `react`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `$discipline.index.tsx`, `DedicatedPhotoView.tsx`, `InvoiceManager.tsx`, `published-store.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `AdaptiveThumb.tsx`, `dependencies`, `expandable-gallery.tsx`, `vault.site-content.tsx`, `contact.tsx`, `__root.tsx`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `locale.ts`, `vault.media.tsx`, `seo.ts`, `cn`, `vault.pages.tsx`, `brand-discovery.tsx`, `withLocale`, `vault.tsx`, `LogoHoverEffect.tsx`, `vault.blog.tsx`, `photo-inventory.ts`, `BinaryBannerCanvas.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `DedicatedPhotoView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13174603174603175 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `blobCredentials` to `migrate-videos-to-vercel.mjs`, `package.json`, `migrate-studio-invoices.mjs`, `vault.media.tsx`, `ref_node_fs`, `dependencies`, `project-management-telegram.server.ts`, `ref_node_assert`, `vercel-private-content.server.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._
- **Should `ProjectManagementWorkspace.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0669753086419753 - nodes in this community are weakly interconnected._