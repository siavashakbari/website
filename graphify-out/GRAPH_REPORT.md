# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 189 files · ~245,669 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1789 nodes · 4580 edges · 68 communities (58 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `421b77d2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- getVaultPages
- studio-store.ts
- InvoiceManager.tsx
- ProjectFlow.tsx
- visual-identity-assets.ts
- vault.media.tsx
- routeTree.gen.ts
- about.tsx
- studio-export.server.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- @tanstack/react-router
- compilerOptions
- components.json
- studio-telegram.server.ts
- test-all-routes-live.mjs
- vault.site-content.tsx
- ping
- devDependencies
- vite.config.ts
- 20261208000100_studio.sql
- react
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- studio.server.ts
- recover-and-compress.mjs
- taxonomy.ts
- $discipline.$specialty.$project.index.tsx
- eslint.config.js
- cn
- published-store.ts
- grow-to-band.mjs
- __root.tsx
- package.json
- scripts
- compress-images.mjs
- StudioInputError
- AdaptiveThumb.tsx
- migrate-bilingual-content.mjs
- expandable-gallery.tsx
- readPublishedSiteContent
- vault.pages.tsx
- inventory-assets.ts
- brand-discovery.tsx
- withLocale
- ref_node_fs
- studioDb
- telegram-api.server.ts
- FileRoutesByPath
- StudioWorkspace.tsx
- 20261112_vault_content.sql
- site-content.ts
- portfolio-schema.ts
- DedicatedPhotoView.tsx
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 57 edges
2. `useLocale()` - 54 edges
3. `localizedText()` - 49 edges
4. `react` - 47 edges
5. `FileRoutesByPath` - 44 edges
6. `normalizeProjectSlug()` - 37 edges
7. `getVaultPages()` - 36 edges
8. `isContentReady()` - 34 edges
9. `withLocale()` - 33 edges
10. `currentLocale()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `PageNodeCardProps` --references--> `VaultPageItem`  [EXTRACTED]
  src/routes/vault.pages.tsx → src/lib/vault-store.ts
- `getCustomTaxonomy()` --calls--> `isContentReady()`  [EXTRACTED]
  src/lib/studio-store.ts → src/lib/published-store.ts
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/StudioWorkspace.tsx → src/lib/studio-model.ts
- `notifyStudioNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts
- `notifyStudioTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (68 total, 10 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "getVaultPages"
Cohesion: 0.25
Nodes (21): resolveInventoryImage(), getPublishedArray(), isContentReady(), getDeletedProjectIds(), getStudioProjects(), getGalleryMediaForRoute(), getVaultPages(), isRouteOrAncestorHidden() (+13 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.07
Nodes (35): DedicatedPhotoLoaderData, codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap (+27 more)

### Community 4 - "InvoiceManager.tsx"
Cohesion: 0.06
Nodes (50): @supabase/supabase-js, @vercel/blob, blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup(), blog (+42 more)

### Community 5 - "ProjectFlow.tsx"
Cohesion: 0.10
Nodes (31): EditProps, FlowRecordInspector(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter(), initialView (+23 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "vault.media.tsx"
Cohesion: 0.13
Nodes (27): PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), resolveImmediateMediaSrc(), extFromMediaSrc() (+19 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (62): Route, Route, Route, Route, Route, Route, Route, AboutRoute (+54 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (23): ABOUT_EDITORIAL_FIELDS, CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, easeOut, editableAboutIds (+15 more)

### Community 10 - "studio-export.server.ts"
Cohesion: 0.13
Nodes (23): csv(), Diagram, escapeHtml(), ExportFormat, ExportMode, flowHtml(), flowPdf(), Section (+15 more)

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
Nodes (21): dependencies, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, motion@^12.42.2, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0 (+13 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.13
Nodes (36): resolveKnownAssetFile(), deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl(), listMediaBlobKeys(), objectUrlCache, openBlobDb() (+28 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "@tanstack/react-router"
Cohesion: 0.14
Nodes (17): @tanstack/react-router, CoverTile(), CoverTileProps, CustomDatePickerProps, ROOTS, coverTileImage(), DisciplinesMarquee(), LanguageSwitch() (+9 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "studio-telegram.server.ts"
Cohesion: 0.18
Nodes (35): flowReport(), projectReport(), signStudioExport(), activeProject(), localDay(), nextAction(), nextWeekday(), openTask() (+27 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.17
Nodes (16): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones() (+8 more)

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

### Community 27 - "react"
Cohesion: 0.12
Nodes (29): lucide-react, react, BackToTop(), BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth() (+21 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "studio.server.ts"
Cohesion: 0.16
Nodes (22): cents(), Client, decimal(), Entry, financeTotals(), FlowNode, InboxItem, InvoiceSummary (+14 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 34 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.14
Nodes (38): DedicatedPhotoView(), DisciplineCircleMap(), NotFoundPage(), PublishedPageLoading(), LiquidWaveSpinner(), HiddenPageNotice(), UITypeCode, PageHeader() (+30 more)

### Community 35 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 36 - "cn"
Cohesion: 0.11
Nodes (27): motion, HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem, DropdownMenuContent (+19 more)

### Community 37 - "published-store.ts"
Cohesion: 0.05
Nodes (59): browser(), PublishStatus(), consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, isNonPublicPath(), localeFromPath(), requestLocales (+51 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "__root.tsx"
Cohesion: 0.13
Nodes (15): seedPublishedContent(), SITE_NAME, TWITTER_HANDLE, CloseIcon(), ErrorComponent(), Header(), HoverFooter, isDisciplinePath() (+7 more)

### Community 40 - "package.json"
Cohesion: 0.18
Nodes (10): clsx@^2.1.1, @tanstack/react-query@^5.101.1, @tanstack/router-plugin@^1.168.18, name, private, sideEffects, type, clsx (+2 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "StudioInputError"
Cohesion: 0.38
Nodes (17): exportSignature(), permitsStudioExport(), save(), saveStudioAsset(), studioWrite(), taskMutation(), amount(), choice() (+9 more)

### Community 44 - "AdaptiveThumb.tsx"
Cohesion: 0.10
Nodes (28): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI_TYPE_REGISTRY (+20 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.73
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 47 - "readPublishedSiteContent"
Cohesion: 0.27
Nodes (12): readPublishedSiteContent(), siteLocalized(), AboutPage(), createDefaultFilters(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection() (+4 more)

### Community 48 - "vault.pages.tsx"
Cohesion: 0.07
Nodes (43): mediabunny@^1.66.6, mediabunny, UI_TYPE_LIST, BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory (+35 more)

### Community 49 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetStem()

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 51 - "withLocale"
Cohesion: 0.20
Nodes (19): withLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, PageSeoInput (+11 more)

### Community 53 - "studioDb"
Cohesion: 0.57
Nodes (5): studioDb(), sameSecret(), webhookSecret(), Route, Route

### Community 54 - "telegram-api.server.ts"
Cohesion: 0.36
Nodes (7): sendTelegram(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 55 - "FileRoutesByPath"
Cohesion: 0.18
Nodes (13): dedicatedPhotoHead(), currentLocale(), pageHead(), Route, Route, Route, Route, DedicatedPhotoRouteComponent() (+5 more)

### Community 56 - "StudioWorkspace.tsx"
Cohesion: 0.14
Nodes (37): TransactionEdit(), Editor(), Field(), RemoveRecord(), BoardImage(), ClientEditor(), Clients(), Download (+29 more)

### Community 59 - "site-content.ts"
Cohesion: 0.14
Nodes (18): validateMilestones(), defaults, Skill, skillRatings, validateSkills(), contentStorage, SITE_DESCRIPTION, SITE_TITLE_DEFAULT (+10 more)

### Community 64 - "portfolio-schema.ts"
Cohesion: 0.15
Nodes (13): trackCommissionInquiryFromAsset(), trackCreditClick(), trackPortfolioAssetView(), Window, CreditEntry, DISCIPLINE_CODE_MAP, DISCIPLINE_QUICK_TAGS, DISCIPLINE_ROLE_MATRIX (+5 more)

### Community 67 - "DedicatedPhotoView.tsx"
Cohesion: 0.21
Nodes (30): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), formatSlugLabel(), isVideoAsset(), looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader() (+22 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `getVaultPages`, `InvoiceManager.tsx`, `ProjectFlow.tsx`, `vault.media.tsx`, `routeTree.gen.ts`, `about.tsx`, `studio-export.server.ts`, `dependencies`, `vault.site-content.tsx`, `react`, `$discipline.$specialty.$project.index.tsx`, `published-store.ts`, `__root.tsx`, `package.json`, `StudioInputError`, `AdaptiveThumb.tsx`, `vault.pages.tsx`, `brand-discovery.tsx`, `withLocale`, `studioDb`, `telegram-api.server.ts`, `FileRoutesByPath`, `StudioWorkspace.tsx`, `DedicatedPhotoView.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `InvoiceManager.tsx`, `ProjectFlow.tsx`, `vault.media.tsx`, `about.tsx`, `dependencies`, `vault-store.ts`, `@tanstack/react-router`, `vault.site-content.tsx`, `$discipline.$specialty.$project.index.tsx`, `cn`, `published-store.ts`, `__root.tsx`, `package.json`, `AdaptiveThumb.tsx`, `expandable-gallery.tsx`, `vault.pages.tsx`, `brand-discovery.tsx`, `withLocale`, `StudioWorkspace.tsx`, `DedicatedPhotoView.tsx`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `studio-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07207207207207207 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `InvoiceManager.tsx` to `migrate-videos-to-vercel.mjs`, `published-store.ts`, `package.json`, `dependencies`, `vault.pages.tsx`, `ref_node_fs`, `studio.server.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `InvoiceManager.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05674044265593561 - nodes in this community are weakly interconnected._
- **Should `ProjectFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0990990990990991 - nodes in this community are weakly interconnected._