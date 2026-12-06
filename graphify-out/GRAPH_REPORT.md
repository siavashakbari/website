# Graph Report - Creative Showcase Studio  (2026-12-06)

## Corpus Check
- 153 files · ~219,885 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1509 nodes · 3589 edges · 52 communities (51 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3c4ee689`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.index.tsx
- normalizeDisciplineSlug
- published-store.ts
- DedicatedPhotoView.tsx
- visual-identity-assets.ts
- site-content.ts
- routeTree.gen.ts
- about.tsx
- webcodecs-transcoder.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- studio-store.ts
- compilerOptions
- components.json
- locale.ts
- test-all-routes-live.mjs
- $discipline.$specialty.$project.index.tsx
- ping
- package.json
- vite.config.ts
- contact.tsx
- api.private-content.ts
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- @tanstack/react-router
- recover-and-compress.mjs
- api.contact.ts
- brand-discovery.tsx
- CustomDatePicker.tsx
- react
- BinaryBannerCanvas.tsx
- grow-to-band.mjs
- @tanstack/react-router
- scripts
- compress-images.mjs
- migrate-bilingual-content.mjs
- test-vault-ssr-first-render.mjs
- portfolio-schema.ts
- vercel-blob-content.server.ts
- seo.ts
- inventory-assets.ts
- taxonomy.ts
- vault.blog.tsx
- getVaultPages
- start.ts

## God Nodes (most connected - your core abstractions)
1. `useLocale()` - 54 edges
2. `localizedText()` - 47 edges
3. `@tanstack/react-router` - 45 edges
4. `react` - 43 edges
5. `normalizeProjectSlug()` - 37 edges
6. `getVaultPages()` - 36 edges
7. `FileRoutesByPath` - 35 edges
8. `isContentReady()` - 34 edges
9. `withLocale()` - 33 edges
10. `currentLocale()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `DedicatedPhotoRouteComponent()` --calls--> `DedicatedPhotoView()`  [EXTRACTED]
  src/routes/$discipline.$specialty.$project.$photoId.tsx → src/components/DedicatedPhotoView.tsx
- `FileRoutesById` --references--> `Route`  [EXTRACTED]
  src/routeTree.gen.ts → src/routes/__root.tsx
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `errorMiddleware` --calls--> `renderErrorPage()`  [EXTRACTED]
  src/start.ts → src/lib/error-page.ts
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts

## Import Cycles
- None detected.

## Communities (52 total, 1 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.18
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.12
Nodes (16): UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, projects, FLAT_FIELDS, DisciplineMediaItem, DisciplineRouteData, LEGACY_SINGLE_SEGMENT_REDIRECTS (+8 more)

### Community 3 - "normalizeDisciplineSlug"
Cohesion: 0.15
Nodes (23): looksLikeMediaCode(), redirectToCanonicalPath(), NotFoundPage(), codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug() (+15 more)

### Community 4 - "published-store.ts"
Cohesion: 0.05
Nodes (58): html-to-image@^1.11.13, jspdf@^4.2.1, html-to-image, jspdf, SIGNATURE_DATA_URL, Logo(), PublishedPageLoading(), LiquidWaveSpinner() (+50 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.30
Nodes (19): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), formatSlugLabel(), resolveDedicatedPhotoLoader(), SiblingNavTarget, synthesizePhotoFromVault(), getMergedPhotoInventory() (+11 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "site-content.ts"
Cohesion: 0.13
Nodes (26): appearanceSettings, isLocalized(), Localized, previousLandingCopy, publishSiteContent(), readPublishedSiteContent(), readSiteContent(), SITE_CONTENT_KEY (+18 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (47): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+39 more)

### Community 9 - "about.tsx"
Cohesion: 0.06
Nodes (40): ABOUT_EDITORIAL_FIELDS, AboutPage(), CAREER_MILESTONES, CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, CategoryKey (+32 more)

### Community 10 - "webcodecs-transcoder.ts"
Cohesion: 0.20
Nodes (13): mp4-muxer@^5.2.2, mp4box@^2.5.0, mp4-muxer, mp4box, extractVideoSamples(), isWebCodecsSupported(), ParsedVideo, parseFile() (+5 more)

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
Nodes (22): dependencies, clsx@^2.1.1, lucide-react@^0.575.0, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0, @supabase/supabase-js@^2.117.2, tailwind-merge@^3.5.0 (+14 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.06
Nodes (83): UI_TYPE_LIST, PageHeader(), PageHeaderProps, UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard(), VideoShowcaseItem, KeyValuePair (+75 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "studio-store.ts"
Cohesion: 0.10
Nodes (26): Project, contentStorage, isContentReady(), isVercelContentBackend, CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem() (+18 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "locale.ts"
Cohesion: 0.14
Nodes (21): consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState, requestLocales (+13 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.19
Nodes (17): DedicatedPhotoLoaderData, DedicatedPhotoView(), isVideoAsset(), projectBackButtonClass, projectBackButtonMobileClass, subscribeToStudioStore(), getDeletedVaultPageKeys(), subscribeToVaultStore() (+9 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.09
Nodes (31): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+23 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite, vite (+5 more)

### Community 26 - "contact.tsx"
Cohesion: 0.33
Nodes (10): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), siteField(), BehanceIcon(), Contact(), easeInOutCubic() (+2 more)

### Community 27 - "api.private-content.ts"
Cohesion: 0.47
Nodes (7): readVercelPrivateContent(), readWithEtag(), saveVercelPrivateContent(), validatePrivateData(), headers, json(), Route

### Community 28 - "ref_node_fs"
Cohesion: 0.20
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.20
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "@tanstack/react-router"
Cohesion: 0.12
Nodes (14): @tanstack/react-router, Route, Route, Route, Route, Route, Route, Route (+6 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "api.contact.ts"
Cohesion: 0.36
Nodes (7): sendTelegram(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 34 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 35 - "CustomDatePicker.tsx"
Cohesion: 0.50
Nodes (4): CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale

### Community 36 - "react"
Cohesion: 0.07
Nodes (39): motion@^12.42.2, motion, HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem (+31 more)

### Community 37 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "@tanstack/react-router"
Cohesion: 0.18
Nodes (14): CoverTile(), CoverTileProps, ROOTS, coverTileImage(), DisciplinesMarquee(), LanguageSwitch(), HiddenPageNotice(), HiddenPageNoticeProps (+6 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.24
Nodes (5): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs(), browser()

### Community 49 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 58 - "portfolio-schema.ts"
Cohesion: 0.16
Nodes (12): trackCommissionInquiryFromAsset(), trackCreditClick(), trackPortfolioAssetView(), Window, DISCIPLINE_CODE_MAP, DISCIPLINE_QUICK_TAGS, DISCIPLINE_ROLE_MATRIX, DisciplineCode (+4 more)

### Community 59 - "vercel-blob-content.server.ts"
Cohesion: 0.17
Nodes (21): @supabase/supabase-js, @vercel/blob, blobCredentials(), collections, notifyIndexNow(), preparePublishedSeo(), RecordData, records() (+13 more)

### Community 61 - "seo.ts"
Cohesion: 0.18
Nodes (22): lucide-react, react, BackToTop(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH (+14 more)

### Community 62 - "inventory-assets.ts"
Cohesion: 0.09
Nodes (30): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), GalleryMediaItem (+22 more)

### Community 64 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 65 - "vault.blog.tsx"
Cohesion: 0.10
Nodes (31): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+23 more)

### Community 66 - "getVaultPages"
Cohesion: 0.30
Nodes (22): dedicatedPhotoHead(), DisciplineCircleMap(), resolveInventoryImage(), currentLocale(), localizedText(), pageHead(), getDeletedProjectIds(), getStudioProjects() (+14 more)

### Community 67 - "start.ts"
Cohesion: 0.22
Nodes (11): @tanstack/react-start@^1.169.4, @tanstack/react-start, withRequestLocale(), ContentSnapshot, loadRequestPublishedSnapshot(), PublishedSnapshot, requestSnapshots, withRequestPublishedSnapshot() (+3 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `seo.ts` to `vault.blog.tsx`, `brand-discovery.tsx`, `CustomDatePicker.tsx`, `react`, `BinaryBannerCanvas.tsx`, `DedicatedPhotoView.tsx`, `@tanstack/react-router`, `published-store.ts`, `about.tsx`, `$discipline.$specialty.index.tsx`, `normalizeDisciplineSlug`, `site-content.ts`, `dependencies`, `vault-store.ts`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `contact.tsx`, `inventory-assets.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.$specialty.index.tsx`, `normalizeDisciplineSlug`, `published-store.ts`, `DedicatedPhotoView.tsx`, `site-content.ts`, `about.tsx`, `dependencies`, `vault-store.ts`, `locale.ts`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `contact.tsx`, `api.private-content.ts`, `api.contact.ts`, `brand-discovery.tsx`, `@tanstack/react-router`, `vercel-blob-content.server.ts`, `seo.ts`, `inventory-assets.ts`, `vault.blog.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `$discipline.$specialty.index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12333333333333334 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-start` connect `start.ts` to `locale.ts`, `package.json`, `vite.config.ts`, `vercel-blob-content.server.ts`, `@tanstack/react-router`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `published-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.054746835443037975 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._