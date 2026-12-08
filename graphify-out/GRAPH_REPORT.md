# Graph Report - Creative Showcase Studio  (2026-12-08)

## Corpus Check
- 183 files · ~239,074 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1748 nodes · 4367 edges · 83 communities (65 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 44 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c7a00f85`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.index.tsx
- portfolio-schema.ts
- blobCredentials
- DedicatedPhotoView.tsx
- visual-identity-assets.ts
- CustomDatePicker.tsx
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
- studio.server.ts
- test-all-routes-live.mjs
- vault.site-content.tsx
- ping
- package.json
- vite.config.ts
- 20261208000100_studio.sql
- index.ts
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- InvoiceManager.tsx
- recover-and-compress.mjs
- telegram-api.server.ts
- brand-discovery.tsx
- FileRoutesByPath
- cn
- BinaryBannerCanvas.tsx
- grow-to-band.mjs
- __root.tsx
- site-content.ts
- scripts
- compress-images.mjs
- local-media-db.ts
- inventory-assets.ts
- migrate-bilingual-content.mjs
- vault.blog.tsx
- locale.ts
- vault.pages.tsx
- ref_node_fs
- published-store.ts
- seo.ts
- $discipline.$specialty.$project.index.tsx
- vercel-private-content.server.ts
- vault.media.tsx
- migrate-studio-invoices.mjs
- StudioWorkspace.tsx
- 20261112_vault_content.sql
- readPublishedSiteContent
- expandable-gallery.tsx
- test-vault-ssr-first-render.mjs
- $discipline.$specialty.index.tsx
- vault.tsx
- UI02_HorizontalScroll.tsx
- taxonomy.ts
- LanguageSwitch.tsx
- @tanstack/react-router
- start.ts
- admin.tsx
- admin.blog.tsx
- admin.index.tsx
- admin.inventory.tsx
- admin.invoices.tsx
- admin.projects.tsx
- 20261208000300_studio_invoice_archive.sql
- vault.index.tsx
- vault.invoices.tsx
- vault.studio.tsx
- vault.studio.index.tsx

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 55 edges
2. `useLocale()` - 54 edges
3. `localizedText()` - 49 edges
4. `react` - 45 edges
5. `FileRoutesByPath` - 44 edges
6. `normalizeProjectSlug()` - 37 edges
7. `getVaultPages()` - 36 edges
8. `isContentReady()` - 34 edges
9. `withLocale()` - 33 edges
10. `currentLocale()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/StudioWorkspace.tsx → src/lib/studio-model.ts
- `getCustomTaxonomy()` --calls--> `isContentReady()`  [EXTRACTED]
  src/lib/studio-store.ts → src/lib/published-store.ts
- `RootComponent()` --indirect_call--> `startPublishedContentSync()`  [INFERRED]
  src/routes/__root.tsx → src/lib/published-store.ts
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx

## Import Cycles
- None detected.

## Communities (83 total, 18 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.index.tsx"
Cohesion: 0.18
Nodes (8): getMediaByCode(), computeClientDisciplineState(), computeInitialDisciplineState(), DisciplineMediaItem, DisciplinePage(), LEGACY_SINGLE_SEGMENT_REDIRECTS, ProjectCardItem, ROOT_DISCIPLINE_META

### Community 3 - "portfolio-schema.ts"
Cohesion: 0.11
Nodes (24): DedicatedPhotoLoaderData, looksLikeMediaCode(), redirectToCanonicalPath(), codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug() (+16 more)

### Community 4 - "blobCredentials"
Cohesion: 0.23
Nodes (15): collections, notifyIndexNow(), preparePublishedSeo(), RecordData, records(), commitSnapshot(), PUBLIC_CONTENT_KEYS, validateSnapshot() (+7 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.22
Nodes (20): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), resolveDedicatedPhotoLoader() (+12 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "CustomDatePicker.tsx"
Cohesion: 0.50
Nodes (4): CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (56): Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute (+48 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (23): ABOUT_EDITORIAL_FIELDS, CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, easeOut, editableAboutIds (+15 more)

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
Cohesion: 0.15
Nodes (32): extFromMediaSrc(), vercelMediaPath(), resolveMediaTitle(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode(), cleanSegment(), computeVaultDiagnostics() (+24 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "studio-store.ts"
Cohesion: 0.10
Nodes (26): Project, getPublishedArray(), isVercelContentBackend, CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem(), extractAssetFilename() (+18 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "studio.server.ts"
Cohesion: 0.08
Nodes (87): csv(), escapeHtml(), ExportFormat, ExportMode, exportSignature(), permitsStudioExport(), projectReport(), Section (+79 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.14
Nodes (18): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, sortMilestones(), validateMilestones() (+10 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.09
Nodes (33): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+25 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, @tanstack/react-start@^1.169.4, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, nitro, @tailwindcss/vite, @tanstack/react-start (+5 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.09
Nodes (25): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+17 more)

### Community 27 - "index.ts"
Cohesion: 0.16
Nodes (14): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeader(), PageHeaderProps, KeyValuePair, VaultMediaItem (+6 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "InvoiceManager.tsx"
Cohesion: 0.17
Nodes (14): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken(), PrivateVaultData, Route (+6 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "telegram-api.server.ts"
Cohesion: 0.36
Nodes (7): sendTelegram(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 34 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 35 - "FileRoutesByPath"
Cohesion: 0.28
Nodes (17): lucide-react, BackToTop(), currentLocale(), jsonLdScript(), pageHead(), getBlogPostBySlug(), getMergedBlogPosts(), subscribeToStudioStore() (+9 more)

### Community 36 - "cn"
Cohesion: 0.09
Nodes (31): motion@^12.42.2, motion, HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem (+23 more)

### Community 37 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "__root.tsx"
Cohesion: 0.13
Nodes (14): getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), CloseIcon(), ErrorComponent(), Header(), HoverFooter, isDisciplinePath() (+6 more)

### Community 40 - "site-content.ts"
Cohesion: 0.18
Nodes (14): Milestone, defaults, Skill, skillRatings, validateSkills(), contentStorage, isLocalized(), Localized (+6 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "local-media-db.ts"
Cohesion: 0.21
Nodes (17): UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard(), VideoShowcaseItem, deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl() (+9 more)

### Community 44 - "inventory-assets.ts"
Cohesion: 0.11
Nodes (24): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI01_VerticalScroll() (+16 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.73
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "vault.blog.tsx"
Cohesion: 0.09
Nodes (32): BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection (+24 more)

### Community 47 - "locale.ts"
Cohesion: 0.20
Nodes (16): consumeLastCapturedError(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState, stripLocale(), switchLocaleUrl() (+8 more)

### Community 48 - "vault.pages.tsx"
Cohesion: 0.20
Nodes (16): PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage() (+8 more)

### Community 49 - "ref_node_fs"
Cohesion: 0.14
Nodes (3): [mode, directory], types, browser()

### Community 50 - "published-store.ts"
Cohesion: 0.29
Nodes (16): PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, discardPendingContentSave(), flushContentSave(), getContentStatus(), hasPendingRecovery() (+8 more)

### Community 51 - "seo.ts"
Cohesion: 0.17
Nodes (14): absoluteUrl(), getSiteUrl(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, PageSeoInput, SITE_DESCRIPTION, SITE_NAME (+6 more)

### Community 52 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.23
Nodes (11): PublishedPageLoading(), LiquidWaveSpinner(), projectBackButtonClass, projectBackButtonMobileClass, projects, CombinedLoaderData, computeInitialProjectState(), ProjectCaseStudyPage() (+3 more)

### Community 53 - "vercel-private-content.server.ts"
Cohesion: 0.20
Nodes (17): @supabase/supabase-js, @vercel/blob, blobCredentials(), requireVaultAdmin(), invoiceDatabase(), PrivateVaultSnapshot, readVercelPrivateContent(), readWithEtag() (+9 more)

### Community 54 - "vault.media.tsx"
Cohesion: 0.36
Nodes (11): ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), waitForPublishedContentSave(), getAvailable4DigitCode() (+3 more)

### Community 55 - "migrate-studio-invoices.mjs"
Cohesion: 0.48
Nodes (5): blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

### Community 56 - "StudioWorkspace.tsx"
Cohesion: 0.10
Nodes (42): button, control, Editor(), Field(), FieldProps, Option, primary, studioLink (+34 more)

### Community 58 - "readPublishedSiteContent"
Cohesion: 0.27
Nodes (12): readPublishedSiteContent(), siteLocalized(), AboutPage(), createDefaultFilters(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection() (+4 more)

### Community 59 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 60 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 61 - "$discipline.$specialty.index.tsx"
Cohesion: 0.21
Nodes (35): resolveInventoryImage(), localizedText(), isContentReady(), getDeletedProjectIds(), normalizeDisciplineSlug(), normalizeProjectSlug(), normalizeSpecialtySlug(), slugify() (+27 more)

### Community 62 - "vault.tsx"
Cohesion: 0.36
Nodes (5): Logo(), supabase, Route, VaultLayout(), VaultSession

### Community 63 - "UI02_HorizontalScroll.tsx"
Cohesion: 0.48
Nodes (6): GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps

### Community 64 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 66 - "@tanstack/react-router"
Cohesion: 0.12
Nodes (35): react, @tanstack/react-router, ContactForm(), ContactFormValues, TOPICS, CoverTile(), CoverTileProps, CustomDatePicker() (+27 more)

### Community 67 - "start.ts"
Cohesion: 0.18
Nodes (13): renderErrorPage(), requestLocales, withRequestLocale(), ContentSnapshot, loadRequestPublishedSnapshot(), PublishedSnapshot, requestSnapshots, withRequestPublishedSnapshot() (+5 more)

## Knowledge Gaps
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.index.tsx`, `portfolio-schema.ts`, `blobCredentials`, `DedicatedPhotoView.tsx`, `about.tsx`, `dependencies`, `studio.server.ts`, `vault.site-content.tsx`, `package.json`, `InvoiceManager.tsx`, `telegram-api.server.ts`, `brand-discovery.tsx`, `FileRoutesByPath`, `__root.tsx`, `inventory-assets.ts`, `vault.blog.tsx`, `locale.ts`, `vault.pages.tsx`, `seo.ts`, `$discipline.$specialty.$project.index.tsx`, `vercel-private-content.server.ts`, `vault.media.tsx`, `StudioWorkspace.tsx`, `$discipline.$specialty.index.tsx`, `vault.tsx`, `UI02_HorizontalScroll.tsx`, `LanguageSwitch.tsx`, `admin.tsx`, `admin.blog.tsx`, `admin.index.tsx`, `admin.inventory.tsx`, `admin.invoices.tsx`, `admin.projects.tsx`, `vault.index.tsx`, `vault.invoices.tsx`, `vault.studio.tsx`, `vault.studio.index.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `react` connect `@tanstack/react-router` to `$discipline.index.tsx`, `portfolio-schema.ts`, `DedicatedPhotoView.tsx`, `CustomDatePicker.tsx`, `about.tsx`, `dependencies`, `vault.site-content.tsx`, `package.json`, `InvoiceManager.tsx`, `brand-discovery.tsx`, `FileRoutesByPath`, `cn`, `BinaryBannerCanvas.tsx`, `__root.tsx`, `local-media-db.ts`, `inventory-assets.ts`, `vault.blog.tsx`, `vault.pages.tsx`, `published-store.ts`, `$discipline.$specialty.$project.index.tsx`, `vault.media.tsx`, `StudioWorkspace.tsx`, `expandable-gallery.tsx`, `$discipline.$specialty.index.tsx`, `vault.tsx`, `UI02_HorizontalScroll.tsx`, `LanguageSwitch.tsx`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `portfolio-schema.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10541310541310542 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `vercel-private-content.server.ts` to `migrate-videos-to-vercel.mjs`, `blobCredentials`, `dependencies`, `vault.pages.tsx`, `ref_node_fs`, `studio.server.ts`, `migrate-studio-invoices.mjs`, `package.json`, `test-vault-ssr-first-render.mjs`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._