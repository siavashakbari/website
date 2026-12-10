# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 187 files · ~245,155 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1790 nodes · 4506 edges · 67 communities (57 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `45f2f62e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.index.tsx
- studio-store.ts
- InvoiceManager.tsx
- DedicatedPhotoView.tsx
- visual-identity-assets.ts
- vault.pages.tsx
- routeTree.gen.ts
- about.tsx
- webcodecs-transcoder.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- ref_node_fs
- compilerOptions
- components.json
- studio.server.ts
- test-all-routes-live.mjs
- vault.site-content.tsx
- ping
- package.json
- vite.config.ts
- 20261208000100_studio.sql
- contact.tsx
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- vercel-private-content.server.ts
- recover-and-compress.mjs
- server.ts
- brand-discovery.tsx
- @tanstack/react-router
- cn
- index.tsx
- grow-to-band.mjs
- __root.tsx
- requireVaultToken
- scripts
- compress-images.mjs
- migrate-studio-invoices.mjs
- AdaptiveThumb.tsx
- migrate-bilingual-content.mjs
- start.ts
- photo-inventory.ts
- vault.blog.tsx
- media-sizing.ts
- local-media-db.ts
- seo.ts
- ref_node_fs
- vercel-blob-content.server.ts
- about-skills.ts
- StudioWorkspace.tsx
- 20261112_vault_content.sql
- test-vault-ssr-first-render.mjs
- localizedText
- taxonomy.ts
- $discipline.$specialty.$project.index.tsx
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 55 edges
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
- `getCustomTaxonomy()` --calls--> `isContentReady()`  [EXTRACTED]
  src/lib/studio-store.ts → src/lib/published-store.ts
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/StudioWorkspace.tsx → src/lib/studio-model.ts
- `notifyStudioNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts
- `notifyStudioTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts

## Import Cycles
- None detected.

## Communities (67 total, 10 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.12
Nodes (33): UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, resolveInventoryImage(), isNonPublicPath(), isContentReady(), getDeletedProjectIds(), getStudioProjects() (+25 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.07
Nodes (35): DedicatedPhotoLoaderData, codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap (+27 more)

### Community 4 - "InvoiceManager.tsx"
Cohesion: 0.16
Nodes (14): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), loadPrivateVaultContent(), savePrivateVaultContent(), PrivateVaultData, PrivateVaultSnapshot, Route (+6 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.16
Nodes (38): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), looksLikeMediaCode() (+30 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "vault.pages.tsx"
Cohesion: 0.13
Nodes (24): UI_TYPE_LIST, PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), CloudUploadResult (+16 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (62): Route, Route, Route, Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute (+54 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (35): readPublishedSiteContent(), siteLocalized(), ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON (+27 more)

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
Cohesion: 0.08
Nodes (26): dependencies, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0 (+18 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.16
Nodes (36): extFromMediaSrc(), vercelMediaPath(), getPublishedArray(), waitForPublishedContentSave(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode(), cleanSegment() (+28 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "studio.server.ts"
Cohesion: 0.08
Nodes (100): csv(), escapeHtml(), ExportFormat, ExportMode, exportSignature(), permitsStudioExport(), projectReport(), Section (+92 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.19
Nodes (13): AboutMilestonesEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones(), aboutSkills() (+5 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.08
Nodes (37): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+29 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.18
Nodes (9): @tailwindcss/vite@^4.2.1, @tanstack/react-start@^1.169.4, vite-tsconfig-paths@^6.0.2, @tailwindcss/vite, @tanstack/react-start, vite-tsconfig-paths, projectRoot, WATCH_ROOT_FILES (+1 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 27 - "contact.tsx"
Cohesion: 0.22
Nodes (15): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale (+7 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.20
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "vercel-private-content.server.ts"
Cohesion: 0.21
Nodes (16): @supabase/supabase-js, @vercel/blob, blobCredentials(), requireVaultAdmin(), invoiceDatabase(), readVercelPrivateContent(), readWithEtag(), saveInvoiceArchive() (+8 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "server.ts"
Cohesion: 0.26
Nodes (8): consumeLastCapturedError(), renderErrorPage(), fetch(), getServerEntry(), isH3SwallowedErrorBody(), normalizeCatastrophicSsrResponse(), ServerEntry, errorMiddleware

### Community 34 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 35 - "@tanstack/react-router"
Cohesion: 0.10
Nodes (20): @tanstack/react-router, telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, Route, Route, Route (+12 more)

### Community 36 - "cn"
Cohesion: 0.07
Nodes (39): motion@^12.42.2, motion, HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem (+31 more)

### Community 37 - "index.tsx"
Cohesion: 0.20
Nodes (12): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth(), SITE_DESCRIPTION, SITE_TITLE_DEFAULT, SITE_SEED (+4 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "__root.tsx"
Cohesion: 0.09
Nodes (35): Logo(), PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, PUBLIC_CONTENT_KEYS, discardPendingContentSave(), flushContentSave() (+27 more)

### Community 40 - "requireVaultToken"
Cohesion: 0.28
Nodes (8): ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), resolveMediaTitle(), requireVaultToken()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "migrate-studio-invoices.mjs"
Cohesion: 0.48
Nodes (5): blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

### Community 44 - "AdaptiveThumb.tsx"
Cohesion: 0.09
Nodes (30): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), GalleryMediaItem (+22 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.57
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "start.ts"
Cohesion: 0.39
Nodes (5): requestLocales, withRequestLocale(), loadRequestPublishedSnapshot(), withRequestPublishedSnapshot(), publishedContentMiddleware

### Community 47 - "photo-inventory.ts"
Cohesion: 0.20
Nodes (10): Window, CreditEntry, DISCIPLINE_CODE_MAP, DISCIPLINE_QUICK_TAGS, DISCIPLINE_ROLE_MATRIX, DisciplineCode, DisciplineRoleDefinition, DisciplineSlug (+2 more)

### Community 48 - "vault.blog.tsx"
Cohesion: 0.13
Nodes (21): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+13 more)

### Community 49 - "media-sizing.ts"
Cohesion: 0.33
Nodes (10): compressVideoToStudioSpec(), computeStudioVideoDimensions(), getVideoExt(), pickRecorderMimeType(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile() (+2 more)

### Community 50 - "local-media-db.ts"
Cohesion: 0.14
Nodes (24): CoverTile(), CoverTileProps, EqualCardItem, UI03_EqualCardsGrid(), UI03_EqualCardsGridProps, UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard() (+16 more)

### Community 51 - "seo.ts"
Cohesion: 0.15
Nodes (29): lucide-react, BackToTop(), HiddenPageNotice(), HiddenPageNoticeProps, currentLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript() (+21 more)

### Community 53 - "vercel-blob-content.server.ts"
Cohesion: 0.20
Nodes (18): collections, notifyIndexNow(), preparePublishedSeo(), RecordData, records(), commitSnapshot(), ContentSnapshot, validateSnapshot() (+10 more)

### Community 55 - "about-skills.ts"
Cohesion: 0.14
Nodes (17): AboutSkillsEditor(), defaults, Skill, skillRatings, validateSkills(), appearanceSettings, isLocalized(), Localized (+9 more)

### Community 56 - "StudioWorkspace.tsx"
Cohesion: 0.08
Nodes (56): react, FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter(), initialView, zoomLimit() (+48 more)

### Community 60 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 61 - "localizedText"
Cohesion: 0.15
Nodes (21): DisciplineCircleMap(), ROOTS, coverTileImage(), DisciplinesMarquee(), LanguageSwitch(), NotFoundPage(), PageHeader(), DISCIPLINES (+13 more)

### Community 64 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 66 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.20
Nodes (13): PublishedPageLoading(), LiquidWaveSpinner(), projectBackButtonClass, projectBackButtonMobileClass, projects, buildGalleryItemsForProject(), CombinedLoaderData, computeClientProjectState() (+5 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.$specialty.index.tsx`, `InvoiceManager.tsx`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `routeTree.gen.ts`, `about.tsx`, `dependencies`, `vault-store.ts`, `studio.server.ts`, `vault.site-content.tsx`, `package.json`, `contact.tsx`, `vercel-private-content.server.ts`, `brand-discovery.tsx`, `index.tsx`, `__root.tsx`, `AdaptiveThumb.tsx`, `vault.blog.tsx`, `local-media-db.ts`, `seo.ts`, `vercel-blob-content.server.ts`, `StudioWorkspace.tsx`, `localizedText`, `$discipline.$specialty.$project.index.tsx`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `react` connect `StudioWorkspace.tsx` to `$discipline.$specialty.index.tsx`, `InvoiceManager.tsx`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `about.tsx`, `dependencies`, `vault-store.ts`, `vault.site-content.tsx`, `package.json`, `contact.tsx`, `brand-discovery.tsx`, `cn`, `index.tsx`, `__root.tsx`, `AdaptiveThumb.tsx`, `vault.blog.tsx`, `local-media-db.ts`, `seo.ts`, `localizedText`, `$discipline.$specialty.$project.index.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `$discipline.$specialty.index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12311265969802555 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `seo.ts` to `brand-discovery.tsx`, `$discipline.$specialty.$project.index.tsx`, `cn`, `DedicatedPhotoView.tsx`, `InvoiceManager.tsx`, `vault.pages.tsx`, `__root.tsx`, `about.tsx`, `dependencies`, `vault-store.ts`, `vault.blog.tsx`, `local-media-db.ts`, `package.json`, `StudioWorkspace.tsx`, `contact.tsx`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `studio-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07207207207207207 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._