# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 186 files · ~244,451 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1781 nodes · 4487 edges · 80 communities (67 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 45 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bd2e224d`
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
- published-store.ts
- recover-and-compress.mjs
- telegram-api.server.ts
- brand-discovery.tsx
- FileRoutesByPath
- lucide-react
- BinaryBannerCanvas.tsx
- grow-to-band.mjs
- __root.tsx
- media-cleanup.ts
- scripts
- compress-images.mjs
- migrate-studio-invoices.mjs
- AdaptiveThumb.tsx
- migrate-bilingual-content.mjs
- motion
- photo-inventory.ts
- vault.blog.tsx
- media-sizing.ts
- local-media-db.ts
- seo.ts
- blog-posts.ts
- locale.ts
- inventory-assets.ts
- about-skills.ts
- StudioWorkspace.tsx
- 20261112_vault_content.sql
- expandable-gallery.tsx
- test-vault-ssr-first-render.mjs
- $discipline.$specialty.index.tsx
- LogoHoverEffect.tsx
- vault.tsx
- taxonomy.ts
- CustomDatePicker.tsx
- $discipline.$specialty.$project.index.tsx
- morphing-text.tsx
- uploadToCloudStorage
- LanguageSwitch.tsx
- admin.tsx
- admin.index.tsx
- admin.inventory.tsx
- vault.studio.tsx
- 20261208000300_studio_invoice_archive.sql
- Register

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 55 edges
2. `useLocale()` - 54 edges
3. `localizedText()` - 49 edges
4. `react` - 46 edges
5. `FileRoutesByPath` - 44 edges
6. `normalizeProjectSlug()` - 37 edges
7. `getVaultPages()` - 36 edges
8. `isContentReady()` - 34 edges
9. `withLocale()` - 33 edges
10. `currentLocale()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `notifyStudioNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts
- `notifyStudioTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `getCustomTaxonomy()` --calls--> `isContentReady()`  [EXTRACTED]
  src/lib/studio-store.ts → src/lib/published-store.ts
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/StudioWorkspace.tsx → src/lib/studio-model.ts

## Import Cycles
- None detected.

## Communities (80 total, 13 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.11
Nodes (34): react, BackToTop(), NotFoundPage(), getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), projects, withLocale() (+26 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.10
Nodes (22): Project, contentStorage, isVercelContentBackend, CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem(), deleteCustomPhotoAsset() (+14 more)

### Community 4 - "InvoiceManager.tsx"
Cohesion: 0.19
Nodes (13): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken(), PrivateVaultData, BankInfo (+5 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.16
Nodes (36): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoLoaderData, DedicatedPhotoView(), formatSlugLabel(), isVideoAsset() (+28 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "vault.pages.tsx"
Cohesion: 0.12
Nodes (24): UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeader(), PageHeaderProps, KeyValuePair, PairedBoxesEditor() (+16 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (55): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+47 more)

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
Cohesion: 0.14
Nodes (38): extFromMediaSrc(), ManagedMedia, managedMediaFromUrl(), vercelMediaPath(), queueMediaCleanup(), resolveMediaTitle(), addDeletedKeys(), buildAssignedRoute() (+30 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "ref_node_fs"
Cohesion: 0.13
Nodes (4): [mode, directory], types, browser(), validateMilestones()

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "studio.server.ts"
Cohesion: 0.08
Nodes (99): csv(), escapeHtml(), ExportFormat, ExportMode, exportSignature(), permitsStudioExport(), projectReport(), Section (+91 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.15
Nodes (17): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, sortMilestones(), aboutSkills() (+9 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.09
Nodes (33): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+25 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.15
Nodes (11): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, @tailwindcss/vite, vite, vite-tsconfig-paths, @vitejs/plugin-react (+3 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 27 - "contact.tsx"
Cohesion: 0.21
Nodes (18): ContactForm(), ContactFormValues, TOPICS, SITE_DESCRIPTION, SITE_TITLE_DEFAULT, readSiteContent(), SITE_SEED, SiteField (+10 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "published-store.ts"
Cohesion: 0.27
Nodes (17): PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, discardPendingContentSave(), flushContentSave(), getContentStatus(), hasPendingRecovery() (+9 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "telegram-api.server.ts"
Cohesion: 0.36
Nodes (6): telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 34 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 35 - "FileRoutesByPath"
Cohesion: 0.12
Nodes (11): Route, Route, Route, Route, Route, Route, Route, Route (+3 more)

### Community 36 - "lucide-react"
Cohesion: 0.24
Nodes (13): lucide-react, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut() (+5 more)

### Community 37 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "__root.tsx"
Cohesion: 0.14
Nodes (14): getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), startPublishedContentSync(), CloseIcon(), Header(), HoverFooter, isDisciplinePath() (+6 more)

### Community 40 - "media-cleanup.ts"
Cohesion: 1.00
Nodes (3): pending(), retryPendingMediaCleanup(), runMediaCleanup()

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
Cohesion: 0.14
Nodes (19): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), GalleryMediaItem (+11 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.73
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "motion"
Cohesion: 0.24
Nodes (8): motion@^12.42.2, motion, LiquidWaveSpinnerProps, sizeClasses, CustomSlider(), formatTime(), VideoPlayer(), VideoPlayerProps

### Community 47 - "photo-inventory.ts"
Cohesion: 0.12
Nodes (16): codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, slugifyValue(), slugMap, stemMap, CreditEntry (+8 more)

### Community 48 - "vault.blog.tsx"
Cohesion: 0.29
Nodes (12): BlogBlocksEditor(), BlogAuthor, BlogCategory, blogMediaUrls(), uploadBlogMedia(), deleteStudioBlogPost(), getStudioBlogPosts(), saveStudioBlogPost() (+4 more)

### Community 49 - "media-sizing.ts"
Cohesion: 0.33
Nodes (10): compressVideoToStudioSpec(), computeStudioVideoDimensions(), getVideoExt(), pickRecorderMimeType(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile() (+2 more)

### Community 50 - "local-media-db.ts"
Cohesion: 0.15
Nodes (23): HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard(), VideoShowcaseItem (+15 more)

### Community 51 - "seo.ts"
Cohesion: 0.19
Nodes (17): absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, PageSeoInput, SITE_NAME (+9 more)

### Community 52 - "blog-posts.ts"
Cohesion: 0.20
Nodes (6): BLOG_CATEGORIES, BLOG_POSTS, BlogCategoryMeta, BlogPost, BlogSection, DEFAULT_AUTHOR

### Community 53 - "locale.ts"
Cohesion: 0.06
Nodes (61): @tanstack/react-start@^1.169.4, @supabase/supabase-js, @tanstack/react-start, @vercel/blob, blobCredentials(), consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE (+53 more)

### Community 54 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile()

### Community 55 - "about-skills.ts"
Cohesion: 0.22
Nodes (12): Milestone, defaults, Skill, skillRatings, validateSkills(), isLocalized(), previousLandingCopy, publishSiteContent() (+4 more)

### Community 56 - "StudioWorkspace.tsx"
Cohesion: 0.09
Nodes (50): Item, ProjectFlow(), saveLink(), select(), projectItems(), button, control, Editor() (+42 more)

### Community 59 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 60 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 61 - "$discipline.$specialty.index.tsx"
Cohesion: 0.18
Nodes (29): DisciplineCircleMap(), ROOTS, coverTileImage(), DisciplinesMarquee(), DISCIPLINES, resolveInventoryImage(), currentLocale(), localizedText() (+21 more)

### Community 62 - "LogoHoverEffect.tsx"
Cohesion: 0.39
Nodes (6): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), FooterBackgroundGradient()

### Community 63 - "vault.tsx"
Cohesion: 0.36
Nodes (5): Logo(), supabase, Route, VaultLayout(), VaultSession

### Community 64 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 65 - "CustomDatePicker.tsx"
Cohesion: 0.40
Nodes (5): CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale

### Community 66 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.15
Nodes (19): @tanstack/react-router, CoverTile(), CoverTileProps, PublishedPageLoading(), LiquidWaveSpinner(), HiddenPageNotice(), HiddenPageNoticeProps, projectBackButtonClass (+11 more)

### Community 67 - "morphing-text.tsx"
Cohesion: 0.53
Nodes (5): MorphingText(), MorphingTextProps, SvgFilters(), Texts(), useMorphingText()

### Community 68 - "uploadToCloudStorage"
Cohesion: 0.53
Nodes (5): CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), PageNodeCard()

### Community 69 - "LanguageSwitch.tsx"
Cohesion: 0.70
Nodes (3): LanguageSwitch(), switchLocaleUrl(), nearestEdge()

## Knowledge Gaps
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `$discipline.$specialty.$project.index.tsx` to `$discipline.$specialty.index.tsx`, `InvoiceManager.tsx`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `about.tsx`, `dependencies`, `vault-store.ts`, `studio.server.ts`, `vault.site-content.tsx`, `package.json`, `contact.tsx`, `telegram-api.server.ts`, `brand-discovery.tsx`, `FileRoutesByPath`, `__root.tsx`, `AdaptiveThumb.tsx`, `vault.blog.tsx`, `local-media-db.ts`, `seo.ts`, `locale.ts`, `StudioWorkspace.tsx`, `$discipline.$specialty.index.tsx`, `vault.tsx`, `LanguageSwitch.tsx`, `admin.tsx`, `admin.index.tsx`, `admin.inventory.tsx`, `vault.studio.tsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `react` connect `$discipline.$specialty.index.tsx` to `InvoiceManager.tsx`, `DedicatedPhotoView.tsx`, `vault.pages.tsx`, `about.tsx`, `dependencies`, `vault-store.ts`, `vault.site-content.tsx`, `package.json`, `contact.tsx`, `published-store.ts`, `brand-discovery.tsx`, `lucide-react`, `BinaryBannerCanvas.tsx`, `__root.tsx`, `AdaptiveThumb.tsx`, `motion`, `vault.blog.tsx`, `local-media-db.ts`, `seo.ts`, `StudioWorkspace.tsx`, `expandable-gallery.tsx`, `$discipline.$specialty.index.tsx`, `LogoHoverEffect.tsx`, `vault.tsx`, `CustomDatePicker.tsx`, `$discipline.$specialty.$project.index.tsx`, `morphing-text.tsx`, `LanguageSwitch.tsx`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `$discipline.$specialty.index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10707070707070707 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `locale.ts` to `migrate-videos-to-vercel.mjs`, `uploadToCloudStorage`, `migrate-studio-invoices.mjs`, `dependencies`, `ref_node_fs`, `studio.server.ts`, `package.json`, `test-vault-ssr-first-render.mjs`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `studio-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09881422924901186 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._