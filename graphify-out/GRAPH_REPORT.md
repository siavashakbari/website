# Graph Report - Creative Showcase Studio  (2026-12-12)

## Corpus Check
- 202 files · ~249,163 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1846 nodes · 4806 edges · 74 communities (65 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c8acff33`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- migrate-videos-to-vercel.mjs
- $discipline.index.tsx
- studio-store.ts
- __root.tsx
- api.project-management.ts
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- locale.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- $discipline.$specialty.index.tsx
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
- vercel-private-content.server.ts
- recover-and-compress.mjs
- __root.tsx
- $discipline.$specialty.$project.index.tsx
- eslint.config.js
- package.json
- locale.ts
- grow-to-band.mjs
- vault.media.tsx
- locale.ts
- scripts
- compress-images.mjs
- ref_node_fs
- cn
- migrate-bilingual-content.mjs
- 20261210000400_vault_resources.sql
- inventory-assets.ts
- vault.pages.tsx
- vercel-blob-content.server.ts
- brand-discovery.tsx
- FileRoutesByPath
- DedicatedPhotoView.tsx
- project-management-telegram.server.ts
- useLocale
- site-content.ts
- media-sizing.ts
- 20261112_vault_content.sql
- index.tsx
- AboutPage
- ref_node_assert
- about-milestones.ts
- SelectedWork
- vault.blog.tsx
- photo-inventory.ts
- local-media-db.ts
- migrate-studio-invoices.mjs
- 20261208000300_studio_invoice_archive.sql

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 64 edges
2. `useLocale()` - 54 edges
3. `localizedText()` - 52 edges
4. `FileRoutesByPath` - 51 edges
5. `react` - 47 edges
6. `withLocale()` - 37 edges
7. `normalizeProjectSlug()` - 37 edges
8. `currentLocale()` - 35 edges
9. `ProjectManagementInputError` - 34 edges
10. `getVaultPages()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `FileRoutesById` --references--> `Route`  [EXTRACTED]
  src/routeTree.gen.ts → src/routes/__root.tsx
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `notifyProjectManagementTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts

## Import Cycles
- None detected.

## Communities (74 total, 9 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.index.tsx"
Cohesion: 0.30
Nodes (25): buildLivePhotoViewState(), resolveInventoryImage(), localizedText(), buildPhotoUrl(), normalizeDisciplineSlug(), normalizeProjectSlug(), normalizeSpecialtySlug(), slugify() (+17 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.17
Nodes (21): projects, getPublishedArray(), isContentReady(), defaultProjectToStudioItem(), extractAssetFilename(), getCanonicalProjectSlug(), getCustomPhotoAssets(), getCustomPhotoMetadata() (+13 more)

### Community 4 - "__root.tsx"
Cohesion: 0.08
Nodes (43): SIGNATURE_DATA_URL, Logo(), PublishedPageLoading(), LiquidWaveSpinner(), AdminInvoicesView(), readLocalCollection(), PublishStatus(), loadPrivateVaultContent() (+35 more)

### Community 5 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.03
Nodes (5): COUPLED_LOGO_PAIRS, CoupledOption, CoupledPair, MOODBOARD_GRID_IMAGES, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.06
Nodes (74): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+66 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (75): Route, Route, Route, Route, Route, Route, Route, Route (+67 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (18): ABOUT_EDITORIAL_FIELDS, CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, easeOut, editableAboutIds (+10 more)

### Community 10 - "locale.ts"
Cohesion: 0.13
Nodes (35): @tanstack/react-start, isNonPublicPath(), withLocale(), collections, notifyIndexNow(), RecordData, absoluteUrl(), getSiteUrl() (+27 more)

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
Nodes (21): dependencies, lucide-react@^0.575.0, mediabunny@^1.66.6, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0, @supabase/supabase-js@^2.117.2, tailwind-merge@^3.5.0 (+13 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.17
Nodes (28): vercelMediaPath(), resolveMediaTitle(), isVercelContentBackend, notifyStudioStoreUpdated(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode(), cleanSegment() (+20 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "$discipline.$specialty.index.tsx"
Cohesion: 0.16
Nodes (21): NotFoundPage(), subscribeToStudioStore(), buildMediaLiveDetailUrl(), getDeletedVaultPageKeys(), getMediaByCode(), subscribeToVaultStore(), computeClientDisciplineState(), computeInitialDisciplineState() (+13 more)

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
Cohesion: 0.15
Nodes (16): AboutMilestonesEditor(), AboutSkillsEditor(), sortMilestones(), aboutSkills(), defaults, Skill, skillRatings, Localized (+8 more)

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
Cohesion: 0.21
Nodes (17): lucide-react, react, BackToTop(), ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), initialView (+9 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.18
Nodes (4): DisciplineCard, DISCIPLINES, Discipline, echoPrimeVideos

### Community 31 - "vercel-private-content.server.ts"
Cohesion: 0.22
Nodes (17): @supabase/supabase-js, @vercel/blob, blobCredentials(), requireVaultAdmin(), invoiceDatabase(), readInvoiceArchive(), readVercelPrivateContent(), readWithEtag() (+9 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "__root.tsx"
Cohesion: 0.18
Nodes (8): appearanceSettings, CloseIcon(), Header(), isDisciplinePath(), MenuIcon(), MobileNav(), TopNavLabel(), WorksDropdown()

### Community 34 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.12
Nodes (20): DedicatedPhotoLoaderData, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, projectBackButtonClass, projectBackButtonMobileClass, FLAT_FIELDS, VaultMediaItem (+12 more)

### Community 35 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 36 - "package.json"
Cohesion: 0.15
Nodes (12): clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, @tanstack/react-query@^5.101.1, name, private, sideEffects, type (+4 more)

### Community 37 - "locale.ts"
Cohesion: 0.13
Nodes (19): consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, localeFromPath(), requestLocales, withRequestLocale(), stripLocale(), withRequestPublishedSnapshot() (+11 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "vault.media.tsx"
Cohesion: 0.31
Nodes (12): extFromMediaSrc(), ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), getAvailable4DigitCode() (+4 more)

### Community 40 - "locale.ts"
Cohesion: 0.22
Nodes (10): CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, LanguageSwitch(), detectedScript(), Locale, LocaleState, switchLocaleUrl() (+2 more)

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
Cohesion: 0.05
Nodes (55): motion@^12.42.2, motion, AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount() (+47 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.57
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 47 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetFile()

### Community 48 - "vault.pages.tsx"
Cohesion: 0.17
Nodes (19): UI_TYPE_LIST, PageHeader(), PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs() (+11 more)

### Community 49 - "vercel-blob-content.server.ts"
Cohesion: 0.20
Nodes (17): preparePublishedSeo(), records(), commitSnapshot(), ContentSnapshot, PUBLIC_CONTENT_KEYS, validateSnapshot(), loadRequestPublishedSnapshot(), PublishedSnapshot (+9 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.23
Nodes (8): @tanstack/react-router, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl(), Route, Route

### Community 51 - "FileRoutesByPath"
Cohesion: 0.44
Nodes (11): currentLocale(), jsonLdScript(), pageHead(), Route, Route, Route, Route, Route (+3 more)

### Community 52 - "DedicatedPhotoView.tsx"
Cohesion: 0.17
Nodes (18): computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), SiblingNavTarget, synthesizePhotoFromVault() (+10 more)

### Community 53 - "project-management-telegram.server.ts"
Cohesion: 0.05
Nodes (128): PEYDA_BASE64, authorized(), headers, json(), RequestContext, csv(), Diagram, escapeHtml() (+120 more)

### Community 54 - "useLocale"
Cohesion: 0.21
Nodes (13): CoverTile(), CoverTileProps, coverTileImage(), DisciplinesMarquee(), HiddenPageNotice(), HiddenPageNoticeProps, EqualCardItem, UI03_EqualCardsGrid() (+5 more)

### Community 55 - "site-content.ts"
Cohesion: 0.23
Nodes (12): validateMilestones(), validateSkills(), contentStorage, isLocalized(), previousLandingCopy, publishSiteContent(), readPublishedSiteContent(), SITE_CONTENT_KEY (+4 more)

### Community 56 - "media-sizing.ts"
Cohesion: 0.27
Nodes (7): uploadBlogMedia(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile(), resizeCanvas(), SizedMediaResult

### Community 59 - "index.tsx"
Cohesion: 0.26
Nodes (9): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth(), SITE_TITLE_DEFAULT, Index(), portraitSrc() (+1 more)

### Community 61 - "AboutPage"
Cohesion: 0.31
Nodes (10): AboutPage(), createDefaultFilters(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection(), t(), Timeline() (+2 more)

### Community 62 - "ref_node_assert"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "about-milestones.ts"
Cohesion: 0.36
Nodes (5): aboutMilestones(), categories, CategoryKey, legacy, Milestone

### Community 64 - "SelectedWork"
Cohesion: 0.70
Nodes (5): SelectedWork(), WorkImage(), WorkLink(), WorkMetadata(), WorkOrbit()

### Community 65 - "vault.blog.tsx"
Cohesion: 0.13
Nodes (21): BlogBlocksEditor(), Props, VaultDeleteButton(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta (+13 more)

### Community 67 - "photo-inventory.ts"
Cohesion: 0.18
Nodes (18): looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader(), codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug() (+10 more)

### Community 68 - "local-media-db.ts"
Cohesion: 0.21
Nodes (17): UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard(), VideoShowcaseItem, deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl() (+9 more)

### Community 70 - "migrate-studio-invoices.mjs"
Cohesion: 0.48
Nodes (5): blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `brand-discovery.tsx` to `__root.tsx`, `api.project-management.ts`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `locale.ts`, `dependencies`, `$discipline.$specialty.index.tsx`, `vault.site-content.tsx`, `contact.tsx`, `vercel-private-content.server.ts`, `__root.tsx`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `locale.ts`, `vault.media.tsx`, `locale.ts`, `cn`, `vault.pages.tsx`, `vercel-blob-content.server.ts`, `DedicatedPhotoView.tsx`, `project-management-telegram.server.ts`, `useLocale`, `index.tsx`, `vault.blog.tsx`, `photo-inventory.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `contact.tsx` to `__root.tsx`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `locale.ts`, `dependencies`, `$discipline.$specialty.index.tsx`, `vault.site-content.tsx`, `__root.tsx`, `$discipline.$specialty.$project.index.tsx`, `package.json`, `vault.media.tsx`, `locale.ts`, `cn`, `vault.pages.tsx`, `brand-discovery.tsx`, `DedicatedPhotoView.tsx`, `useLocale`, `index.tsx`, `vault.blog.tsx`, `photo-inventory.ts`, `local-media-db.ts`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `__root.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0780399274047187 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `contact.tsx` to `vault.blog.tsx`, `$discipline.$specialty.$project.index.tsx`, `__root.tsx`, `package.json`, `__root.tsx`, `ProjectManagementWorkspace.tsx`, `locale.ts`, `about.tsx`, `locale.ts`, `vault.media.tsx`, `cn`, `dependencies`, `vault.pages.tsx`, `brand-discovery.tsx`, `DedicatedPhotoView.tsx`, `useLocale`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._
- **Should `ProjectManagementWorkspace.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.060678962844159315 - nodes in this community are weakly interconnected._