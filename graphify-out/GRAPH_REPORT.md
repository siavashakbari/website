# Graph Report - Creative Showcase Studio  (2026-12-06)

## Corpus Check
- 158 files · ~220,978 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1523 nodes · 3653 edges · 62 communities (57 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8d84963b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.$project.index.tsx
- normalizeDisciplineSlug
- published-store.ts
- DedicatedPhotoView.tsx
- visual-identity-assets.ts
- localizedText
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
- sitemap[.]xml.ts
- test-all-routes-live.mjs
- vault.site-content.tsx
- ping
- package.json
- vite.config.ts
- vault.pages.tsx
- PairedBoxesEditor.tsx
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- FileRoutesByPath
- recover-and-compress.mjs
- api.contact.ts
- brand-discovery.tsx
- CustomDatePicker.tsx
- cn
- BinaryBannerCanvas.tsx
- grow-to-band.mjs
- LanguageSwitch.tsx
- site-content.ts
- scripts
- compress-images.mjs
- resolveImmediateMediaSrc
- local-media-db.ts
- migrate-bilingual-content.mjs
- vault.media.tsx
- getVaultPages
- media-sizing.ts
- test-vault-ssr-first-render.mjs
- PageHeader.tsx
- ref_node_assert
- UI02_HorizontalScroll.tsx
- admin.inventory.tsx
- portfolio-schema.ts
- seo.ts
- taxonomy.ts
- vault.blog.tsx
- __root.tsx
- locale.ts
- vault.index.tsx
- Register

## God Nodes (most connected - your core abstractions)
1. `useLocale()` - 54 edges
2. `localizedText()` - 49 edges
3. `@tanstack/react-router` - 45 edges
4. `react` - 43 edges
5. `normalizeProjectSlug()` - 37 edges
6. `getVaultPages()` - 36 edges
7. `FileRoutesByPath` - 35 edges
8. `isContentReady()` - 34 edges
9. `withLocale()` - 33 edges
10. `currentLocale()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `PageNodeCardProps` --references--> `VaultPageItem`  [EXTRACTED]
  src/routes/vault.pages.tsx → src/lib/vault-store.ts
- `FileRoutesById` --references--> `Route`  [EXTRACTED]
  src/routeTree.gen.ts → src/routes/__root.tsx
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `RootShell()` --calls--> `useLocale()`  [EXTRACTED]
  src/routes/__root.tsx → src/lib/use-locale.ts
- `RootComponent()` --indirect_call--> `startPublishedContentSync()`  [INFERRED]
  src/routes/__root.tsx → src/lib/published-store.ts

## Import Cycles
- None detected.

## Communities (62 total, 5 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.15
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.08
Nodes (44): @tanstack/react-router, BackToTop(), NotFoundPage(), PublishedPageLoading(), LiquidWaveSpinner(), HiddenPageNotice(), HiddenPageNoticeProps, UI_TYPE_REGISTRY (+36 more)

### Community 3 - "normalizeDisciplineSlug"
Cohesion: 0.16
Nodes (20): DedicatedPhotoLoaderData, codeMap, computeItemSeoSlug(), CustomCreditField, getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), PHOTO_INVENTORY (+12 more)

### Community 4 - "published-store.ts"
Cohesion: 0.05
Nodes (73): @supabase/supabase-js, @vercel/blob, SIGNATURE_DATA_URL, Logo(), PublishStatus(), blobCredentials(), withRequestLocale(), loadPrivateVaultContent() (+65 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.19
Nodes (29): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), looksLikeMediaCode() (+21 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "localizedText"
Cohesion: 0.20
Nodes (19): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), SITE_DESCRIPTION, SITE_TITLE_DEFAULT, readSiteContent(), SITE_SEED (+11 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (45): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+37 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (33): ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, createDefaultFilters() (+25 more)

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
Nodes (25): dependencies, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, react-dom@^19.2.0 (+17 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.17
Nodes (31): extFromMediaSrc(), vercelMediaPath(), addDeletedKeys(), buildAssignedRoute(), buildDynamicMediaCode(), cleanSegment(), computeVaultDiagnostics(), deleteVaultMedia() (+23 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "studio-store.ts"
Cohesion: 0.09
Nodes (28): Project, contentStorage, isContentReady(), isVercelContentBackend, CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem() (+20 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "sitemap[.]xml.ts"
Cohesion: 0.16
Nodes (13): @tanstack/react-start, consumeLastCapturedError(), renderErrorPage(), isNonPublicPath(), buildEntries(), escapeXml(), Route, SitemapEntry (+5 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.17
Nodes (15): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), sortMilestones(), aboutSkills(), defaults, Skill, skillRatings (+7 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.09
Nodes (31): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+23 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite, vite (+5 more)

### Community 26 - "vault.pages.tsx"
Cohesion: 0.25
Nodes (12): UI_TYPE_LIST, uploadBlogMedia(), CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), isVideoAssetUrl(), MediaCoverPickerModal() (+4 more)

### Community 27 - "PairedBoxesEditor.tsx"
Cohesion: 0.60
Nodes (4): PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs()

### Community 28 - "ref_node_fs"
Cohesion: 0.25
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.20
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.18
Nodes (4): DisciplineCard, DISCIPLINES, Discipline, echoPrimeVideos

### Community 31 - "FileRoutesByPath"
Cohesion: 0.12
Nodes (11): Route, Route, Route, Route, Route, Route, Route, Route (+3 more)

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

### Community 36 - "cn"
Cohesion: 0.05
Nodes (55): motion@^12.42.2, motion, AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount() (+47 more)

### Community 37 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "LanguageSwitch.tsx"
Cohesion: 0.70
Nodes (3): LanguageSwitch(), switchLocaleUrl(), nearestEdge()

### Community 40 - "site-content.ts"
Cohesion: 0.18
Nodes (16): categories, CategoryKey, legacy, Milestone, validateMilestones(), validateSkills(), isLocalized(), Localized (+8 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.33
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "resolveImmediateMediaSrc"
Cohesion: 0.70
Nodes (4): resolveImmediateMediaSrc(), findDuplicateImageInProject(), sameImage(), sampleImage()

### Community 44 - "local-media-db.ts"
Cohesion: 0.18
Nodes (19): react, CoverTile(), CoverTileProps, EqualCardItem, UI03_EqualCardsGrid(), UI03_EqualCardsGridProps, UI04_VideoShowcase(), UI04_VideoShowcaseProps (+11 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.67
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "vault.media.tsx"
Cohesion: 0.33
Nodes (12): ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), waitForPublishedContentSave(), getAvailable4DigitCode() (+4 more)

### Community 47 - "getVaultPages"
Cohesion: 0.18
Nodes (24): coverTileImage(), DisciplinesMarquee(), assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry() (+16 more)

### Community 48 - "media-sizing.ts"
Cohesion: 0.33
Nodes (10): compressVideoToStudioSpec(), computeStudioVideoDimensions(), getVideoExt(), pickRecorderMimeType(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile() (+2 more)

### Community 49 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 50 - "PageHeader.tsx"
Cohesion: 0.67
Nodes (3): PageHeader(), PageHeaderProps, KeyValuePair

### Community 53 - "UI02_HorizontalScroll.tsx"
Cohesion: 0.48
Nodes (6): GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps

### Community 58 - "portfolio-schema.ts"
Cohesion: 0.20
Nodes (9): CreditEntry, DISCIPLINE_CODE_MAP, DISCIPLINE_QUICK_TAGS, DISCIPLINE_ROLE_MATRIX, DisciplineCode, DisciplineRoleDefinition, DisciplineSlug, ProjectCaseStudy (+1 more)

### Community 61 - "seo.ts"
Cohesion: 0.20
Nodes (23): currentLocale(), localizedText(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH (+15 more)

### Community 64 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 65 - "vault.blog.tsx"
Cohesion: 0.15
Nodes (18): lucide-react, BlogBlocksEditor(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost (+10 more)

### Community 66 - "__root.tsx"
Cohesion: 0.12
Nodes (16): @tanstack/react-query@^5.101.1, @tanstack/react-query, getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), CloseIcon(), ErrorComponent(), Header() (+8 more)

### Community 67 - "locale.ts"
Cohesion: 0.23
Nodes (12): DisciplineCircleMap(), ROOTS, DEFAULT_LOCALE, detectedScript(), localeFromPath(), LocaleState, requestLocales, stripLocale() (+4 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `local-media-db.ts` to `$discipline.$specialty.$project.index.tsx`, `normalizeDisciplineSlug`, `published-store.ts`, `DedicatedPhotoView.tsx`, `localizedText`, `about.tsx`, `dependencies`, `vault.site-content.tsx`, `package.json`, `vault.pages.tsx`, `PairedBoxesEditor.tsx`, `brand-discovery.tsx`, `CustomDatePicker.tsx`, `cn`, `BinaryBannerCanvas.tsx`, `LanguageSwitch.tsx`, `vault.media.tsx`, `getVaultPages`, `UI02_HorizontalScroll.tsx`, `seo.ts`, `vault.blog.tsx`, `__root.tsx`, `locale.ts`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `$discipline.$specialty.$project.index.tsx` to `normalizeDisciplineSlug`, `published-store.ts`, `DedicatedPhotoView.tsx`, `localizedText`, `about.tsx`, `dependencies`, `sitemap[.]xml.ts`, `vault.site-content.tsx`, `package.json`, `vault.pages.tsx`, `FileRoutesByPath`, `api.contact.ts`, `brand-discovery.tsx`, `cn`, `LanguageSwitch.tsx`, `local-media-db.ts`, `vault.media.tsx`, `UI02_HorizontalScroll.tsx`, `admin.inventory.tsx`, `seo.ts`, `vault.blog.tsx`, `__root.tsx`, `locale.ts`, `vault.index.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `$discipline.$specialty.$project.index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0847457627118644 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `vault.blog.tsx` to `$discipline.$specialty.$project.index.tsx`, `CustomDatePicker.tsx`, `cn`, `DedicatedPhotoView.tsx`, `brand-discovery.tsx`, `localizedText`, `__root.tsx`, `about.tsx`, `published-store.ts`, `local-media-db.ts`, `dependencies`, `vault.media.tsx`, `package.json`, `vault.pages.tsx`, `PairedBoxesEditor.tsx`, `seo.ts`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `published-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05174190888476603 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._