# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 198 files · ~247,785 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1818 nodes · 4677 edges · 74 communities (63 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b461a688`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- migrate-videos-to-vercel.mjs
- $discipline.index.tsx
- DedicatedPhotoView.tsx
- InvoiceManager.tsx
- ProjectManagementWorkspace.tsx
- visual-identity-assets.ts
- vercel-blob-content.server.ts
- routeTree.gen.ts
- about.tsx
- published-store.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- locale.ts
- compilerOptions
- components.json
- buildMediaLiveDetailUrl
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
- __root.tsx
- $discipline.$specialty.$project.index.tsx
- eslint.config.js
- package.json
- published-seo.server.ts
- grow-to-band.mjs
- @tanstack/react-router
- site-content.ts
- scripts
- compress-images.mjs
- ref_node_fs
- react
- ref_node_assert
- 20261210000400_vault_resources.sql
- CustomDatePicker.tsx
- vault.pages.tsx
- FileRoutesByPath
- brand-discovery.tsx
- withLocale
- api.contact.ts
- project-management-telegram.server.ts
- AboutPage
- about-skills.ts
- about-milestones.ts
- 20261112_vault_content.sql
- api.project-management.ts
- SelectedWork
- ref_node_assert
- api.private-content.ts
- DedicatedPhotoView.tsx
- admin.tsx
- local-media-db.ts
- migrate-studio-invoices.mjs
- BinaryBannerCanvas.tsx
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 62 edges
2. `useLocale()` - 52 edges
3. `localizedText()` - 47 edges
4. `FileRoutesByPath` - 47 edges
5. `react` - 46 edges
6. `normalizeProjectSlug()` - 37 edges
7. `ProjectManagementInputError` - 34 edges
8. `currentLocale()` - 33 edges
9. `isContentReady()` - 33 edges
10. `getVaultPages()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `InvoiceRoute()` --calls--> `AdminInvoicesView()`  [EXTRACTED]
  src/routes/vault.project-management.finance.invoices.tsx → src/components/vault/InvoiceManager.tsx
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts
- `errorMiddleware` --calls--> `renderErrorPage()`  [EXTRACTED]
  src/start.ts → src/lib/error-page.ts
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (74 total, 11 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.index.tsx"
Cohesion: 0.19
Nodes (38): looksLikeMediaCode(), redirectToCanonicalPath(), coverTileImage(), DisciplinesMarquee(), DISCIPLINES, resolveInventoryImage(), currentLocale(), localizedText() (+30 more)

### Community 3 - "DedicatedPhotoView.tsx"
Cohesion: 0.10
Nodes (46): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), formatSlugLabel(), resolveDedicatedPhotoLoader(), SiblingNavTarget, synthesizePhotoFromVault(), projects (+38 more)

### Community 4 - "InvoiceManager.tsx"
Cohesion: 0.15
Nodes (17): SIGNATURE_DATA_URL, Logo(), AdminInvoicesView(), readLocalCollection(), loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken(), supabase (+9 more)

### Community 5 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.06
Nodes (83): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+75 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "vercel-blob-content.server.ts"
Cohesion: 0.14
Nodes (24): withRequestLocale(), collections, notifyIndexNow(), preparePublishedSeo(), RecordData, records(), commitSnapshot(), ContentSnapshot (+16 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (65): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+57 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (18): ABOUT_EDITORIAL_FIELDS, CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, easeOut, editableAboutIds (+10 more)

### Community 10 - "published-store.ts"
Cohesion: 0.20
Nodes (23): PublishedPageLoading(), LiquidWaveSpinner(), PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, discardPendingContentSave(), flushContentSave() (+15 more)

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
Nodes (21): dependencies, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, mediabunny@^1.66.6, react@^19.2.0, @supabase/supabase-js@^2.117.2 (+13 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.15
Nodes (37): resolveKnownAssetFile(), extFromMediaSrc(), vercelMediaPath(), getPublishedArray(), notifyStudioStoreUpdated(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode() (+29 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "locale.ts"
Cohesion: 0.23
Nodes (15): DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState, requestLocales, stripLocale(), switchLocaleUrl() (+7 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "buildMediaLiveDetailUrl"
Cohesion: 0.16
Nodes (26): NotFoundPage(), HiddenPageNotice(), PageHeader(), UI01_VerticalScroll(), UI02_HorizontalScroll(), UI03_EqualCardsGrid(), codeMap, computeItemSeoSlug() (+18 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.20
Nodes (11): AboutMilestonesEditor(), AboutSkillsEditor(), sortMilestones(), appearanceSettings, SitePageId, getAboutEditorialSeedFields(), editableDraft(), EditableSiteContent (+3 more)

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
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "vercel-private-content.server.ts"
Cohesion: 0.24
Nodes (14): @supabase/supabase-js, @vercel/blob, blobCredentials(), requireVaultAdmin(), invoiceDatabase(), PrivateVaultSnapshot, readVercelPrivateContent(), readWithEtag() (+6 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "__root.tsx"
Cohesion: 0.13
Nodes (13): @tanstack/react-query@^5.101.1, @tanstack/react-query, LanguageSwitch(), nearestEdge(), CloseIcon(), ErrorComponent(), Header(), isDisciplinePath() (+5 more)

### Community 34 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.12
Nodes (20): DedicatedPhotoLoaderData, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeaderProps, projectBackButtonClass, projectBackButtonMobileClass, KeyValuePair (+12 more)

### Community 35 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 36 - "package.json"
Cohesion: 0.18
Nodes (10): @radix-ui/react-dropdown-menu@^2.1.16, react-dom@^19.2.0, tailwind-merge@^3.5.0, name, private, sideEffects, type, @radix-ui/react-dropdown-menu (+2 more)

### Community 37 - "published-seo.server.ts"
Cohesion: 0.21
Nodes (9): @tanstack/react-start, consumeLastCapturedError(), renderErrorPage(), Route, fetch(), getServerEntry(), isH3SwallowedErrorBody(), normalizeCatastrophicSsrResponse() (+1 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "@tanstack/react-router"
Cohesion: 0.11
Nodes (11): @tanstack/react-router, CoverTileProps, HiddenPageNoticeProps, EqualCardItem, UI03_EqualCardsGridProps, Route, Route, Route (+3 more)

### Community 40 - "site-content.ts"
Cohesion: 0.14
Nodes (18): validateSkills(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, PageSeoInput, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE_DEFAULT (+10 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 44 - "react"
Cohesion: 0.05
Nodes (53): motion@^12.42.2, motion, AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount() (+45 more)

### Community 45 - "ref_node_assert"
Cohesion: 0.19
Nodes (6): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs(), validateMilestones(), resolveMediaTitle()

### Community 46 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 47 - "CustomDatePicker.tsx"
Cohesion: 0.50
Nodes (4): CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale

### Community 48 - "vault.pages.tsx"
Cohesion: 0.06
Nodes (46): UI_TYPE_LIST, BlogBlocksEditor(), PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), BLOG_CATEGORIES, BLOG_POSTS (+38 more)

### Community 49 - "FileRoutesByPath"
Cohesion: 0.10
Nodes (14): Route, Route, Route, Route, Route, Route, Route, Route (+6 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.24
Nodes (9): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl() (+1 more)

### Community 51 - "withLocale"
Cohesion: 0.31
Nodes (15): lucide-react, react, BackToTop(), absoluteUrl(), getSiteUrl(), jsonLdScript(), pageHead(), siteJsonLd() (+7 more)

### Community 52 - "api.contact.ts"
Cohesion: 0.36
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 53 - "project-management-telegram.server.ts"
Cohesion: 0.06
Nodes (111): authorized(), headers, json(), RequestContext, csv(), Diagram, escapeHtml(), ExportFormat (+103 more)

### Community 54 - "AboutPage"
Cohesion: 0.27
Nodes (11): aboutMilestones(), AboutPage(), createDefaultFilters(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection(), t() (+3 more)

### Community 55 - "about-skills.ts"
Cohesion: 0.27
Nodes (5): browser(), aboutSkills(), defaults, Skill, skillRatings

### Community 56 - "about-milestones.ts"
Cohesion: 0.32
Nodes (6): categories, CategoryKey, legacy, Milestone, Localized, SiteContent

### Community 59 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 61 - "SelectedWork"
Cohesion: 0.70
Nodes (5): SelectedWork(), WorkImage(), WorkLink(), WorkMetadata(), WorkOrbit()

### Community 62 - "ref_node_assert"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "api.private-content.ts"
Cohesion: 0.67
Nodes (3): headers, json(), Route

### Community 64 - "DedicatedPhotoView.tsx"
Cohesion: 0.16
Nodes (14): dedicatedPhotoHead(), DedicatedPhotoView(), isVideoAsset(), trackCommissionInquiryFromAsset(), trackCreditClick(), trackPortfolioAssetView(), Window, ProjectOrPhotoRouteComponent() (+6 more)

### Community 68 - "local-media-db.ts"
Cohesion: 0.12
Nodes (26): CoverTile(), UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard(), VideoShowcaseItem, assetEntries, AssetEntry, assetModules (+18 more)

### Community 70 - "migrate-studio-invoices.mjs"
Cohesion: 0.48
Nodes (5): blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

### Community 71 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.index.tsx`, `DedicatedPhotoView.tsx`, `InvoiceManager.tsx`, `ProjectManagementWorkspace.tsx`, `vercel-blob-content.server.ts`, `about.tsx`, `dependencies`, `vault-store.ts`, `locale.ts`, `buildMediaLiveDetailUrl`, `vault.site-content.tsx`, `contact.tsx`, `vercel-private-content.server.ts`, `__root.tsx`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `published-seo.server.ts`, `react`, `vault.pages.tsx`, `FileRoutesByPath`, `brand-discovery.tsx`, `withLocale`, `api.contact.ts`, `project-management-telegram.server.ts`, `api.project-management.ts`, `api.private-content.ts`, `DedicatedPhotoView.tsx`, `admin.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `withLocale` to `$discipline.index.tsx`, `DedicatedPhotoView.tsx`, `InvoiceManager.tsx`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `published-store.ts`, `dependencies`, `vault-store.ts`, `buildMediaLiveDetailUrl`, `vault.site-content.tsx`, `contact.tsx`, `__root.tsx`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `@tanstack/react-router`, `react`, `CustomDatePicker.tsx`, `vault.pages.tsx`, `brand-discovery.tsx`, `local-media-db.ts`, `BinaryBannerCanvas.tsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `DedicatedPhotoView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10289115646258504 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `vercel-private-content.server.ts` to `migrate-videos-to-vercel.mjs`, `package.json`, `migrate-studio-invoices.mjs`, `vercel-blob-content.server.ts`, `ref_node_fs`, `dependencies`, `vault.pages.tsx`, `project-management-telegram.server.ts`, `ref_node_assert`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `InvoiceManager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1452991452991453 - nodes in this community are weakly interconnected._
- **Should `ProjectManagementWorkspace.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05562714776632302 - nodes in this community are weakly interconnected._