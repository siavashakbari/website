# Graph Report - Creative Showcase Studio  (2026-12-08)

## Corpus Check
- 183 files · ~239,059 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1738 nodes · 4379 edges · 81 communities (61 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b129f65c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.index.tsx
- portfolio-schema.ts
- blobCredentials
- DedicatedPhotoView.tsx
- visual-identity-assets.ts
- ContactForm.tsx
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
- vault.media.tsx
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- media-sizing.ts
- recover-and-compress.mjs
- api.contact.ts
- brand-discovery.tsx
- blog-posts.ts
- cn
- BinaryBannerCanvas.tsx
- grow-to-band.mjs
- InvoiceManager.tsx
- site-content.ts
- scripts
- compress-images.mjs
- local-media-db.ts
- local-media-db.ts
- migrate-bilingual-content.mjs
- vault.media.tsx
- locale.ts
- AdaptiveThumb.tsx
- test-vault-ssr-first-render.mjs
- published-store.ts
- ref_node_assert
- photo-inventory.ts
- vercel-private-content.server.ts
- about-milestones.ts
- migrate-studio-invoices.mjs
- StudioWorkspace.tsx
- 20261112_vault_content.sql
- admin.tsx
- admin.blog.tsx
- admin.index.tsx
- seo.ts
- admin.inventory.tsx
- admin.invoices.tsx
- taxonomy.ts
- vault.blog.tsx
- __root.tsx
- locale.ts
- admin.projects.tsx
- vault.index.tsx
- vault.invoices.tsx
- vault.studio.tsx
- vault.studio.index.tsx
- Register
- 20261208000300_studio_invoice_archive.sql
- server.ts
- ref_node_fs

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
- `FileRoutesById` --references--> `Route`  [EXTRACTED]
  src/routeTree.gen.ts → src/routes/__root.tsx
- `getCustomTaxonomy()` --calls--> `isContentReady()`  [EXTRACTED]
  src/lib/studio-store.ts → src/lib/published-store.ts
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/StudioWorkspace.tsx → src/lib/studio-model.ts
- `Overview()` --indirect_call--> `openTask()`  [INFERRED]
  src/components/vault/StudioWorkspace.tsx → src/lib/studio-model.ts
- `telegramCommand()` --indirect_call--> `activeProject()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/lib/studio-model.ts

## Import Cycles
- None detected.

## Communities (81 total, 20 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.13
Nodes (49): buildLivePhotoViewState(), looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader(), UITypeCode, resolveInventoryImage(), isContentReady(), getCanonicalProjectSlug() (+41 more)

### Community 3 - "portfolio-schema.ts"
Cohesion: 0.22
Nodes (9): Window, DISCIPLINE_CODE_MAP, DISCIPLINE_QUICK_TAGS, DISCIPLINE_ROLE_MATRIX, DisciplineCode, DisciplineRoleDefinition, DisciplineSlug, ProjectCaseStudy (+1 more)

### Community 4 - "blobCredentials"
Cohesion: 0.21
Nodes (16): collections, notifyIndexNow(), preparePublishedSeo(), RecordData, records(), commitSnapshot(), PUBLIC_CONTENT_KEYS, validateSnapshot() (+8 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.13
Nodes (27): react, computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoLoaderData, DedicatedPhotoView(), formatSlugLabel(), isVideoAsset() (+19 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.03
Nodes (5): COUPLED_LOGO_PAIRS, CoupledOption, CoupledPair, MOODBOARD_GRID_IMAGES, MoodboardItem

### Community 7 - "ContactForm.tsx"
Cohesion: 0.19
Nodes (11): motion@^12.42.2, motion, ContactFormValues, TOPICS, CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS (+3 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (58): Route, Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute (+50 more)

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
Cohesion: 0.16
Nodes (21): vercelMediaPath(), getPublishedArray(), addDeletedKeys(), cleanSegment(), computeVaultDiagnostics(), deleteVaultPage(), filenameKeyFromSrc(), getDeletedVaultCounts() (+13 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "studio-store.ts"
Cohesion: 0.11
Nodes (20): Project, CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem(), deleteCustomPhotoAsset(), extractAssetFilename(), getCustomPhotoAssets() (+12 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "studio.server.ts"
Cohesion: 0.08
Nodes (89): PEYDA_BASE64, csv(), escapeHtml(), ExportFormat, ExportMode, exportSignature(), permitsStudioExport(), projectReport() (+81 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.22
Nodes (12): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), sortMilestones(), appearanceSettings, readSiteContent(), SitePageId, getAboutEditorialSeedFields() (+4 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "package.json"
Cohesion: 0.09
Nodes (33): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+25 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, @tanstack/react-start@^1.169.4, vite-tsconfig-paths@^6.0.2, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, @tailwindcss/vite, @tanstack/react-start, vite (+5 more)

### Community 26 - "20261208000100_studio.sql"
Cohesion: 0.13
Nodes (19): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+11 more)

### Community 27 - "vault.media.tsx"
Cohesion: 0.14
Nodes (22): PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), CloudUploadResult, publishInlineMedia() (+14 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.20
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "media-sizing.ts"
Cohesion: 0.33
Nodes (10): compressVideoToStudioSpec(), computeStudioVideoDimensions(), getVideoExt(), pickRecorderMimeType(), processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile() (+2 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "api.contact.ts"
Cohesion: 0.36
Nodes (7): sendTelegram(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 34 - "brand-discovery.tsx"
Cohesion: 0.48
Nodes (5): BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 35 - "blog-posts.ts"
Cohesion: 0.20
Nodes (6): BLOG_CATEGORIES, BLOG_POSTS, BlogCategoryMeta, BlogPost, BlogSection, DEFAULT_AUTHOR

### Community 36 - "cn"
Cohesion: 0.07
Nodes (38): lucide-react, HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), DropdownMenuCheckboxItem, DropdownMenuContent (+30 more)

### Community 37 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "InvoiceManager.tsx"
Cohesion: 0.13
Nodes (19): SIGNATURE_DATA_URL, Logo(), AdminInvoicesView(), readLocalCollection(), loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken(), supabase (+11 more)

### Community 40 - "site-content.ts"
Cohesion: 0.19
Nodes (15): validateMilestones(), defaults, Skill, skillRatings, validateSkills(), isLocalized(), Localized, previousLandingCopy (+7 more)

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "local-media-db.ts"
Cohesion: 0.26
Nodes (12): deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl(), listMediaBlobKeys(), objectUrlCache, openBlobDb(), resolveImmediateMediaSrc() (+4 more)

### Community 44 - "local-media-db.ts"
Cohesion: 0.14
Nodes (21): CoverTile(), CoverTileProps, UI_TYPE_LIST, UI_TYPE_REGISTRY, UITypeDefinition, GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile() (+13 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.57
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "vault.media.tsx"
Cohesion: 0.20
Nodes (22): extFromMediaSrc(), ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), resolveMediaTitle() (+14 more)

### Community 47 - "locale.ts"
Cohesion: 0.18
Nodes (23): NotFoundPage(), getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), isNonPublicPath(), localeFromPath(), LocaleState, stripLocale() (+15 more)

### Community 48 - "AdaptiveThumb.tsx"
Cohesion: 0.11
Nodes (24): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI01_VerticalScroll() (+16 more)

### Community 49 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 50 - "published-store.ts"
Cohesion: 0.18
Nodes (23): PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, contentStorage, discardPendingContentSave(), flushContentSave(), getContentStatus() (+15 more)

### Community 52 - "photo-inventory.ts"
Cohesion: 0.24
Nodes (9): codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap, stemMap (+1 more)

### Community 53 - "vercel-private-content.server.ts"
Cohesion: 0.19
Nodes (18): @supabase/supabase-js@^2.117.2, @supabase/supabase-js, @vercel/blob, blobCredentials(), requireVaultAdmin(), invoiceDatabase(), PrivateVaultSnapshot, readVercelPrivateContent() (+10 more)

### Community 54 - "about-milestones.ts"
Cohesion: 0.47
Nodes (4): categories, CategoryKey, legacy, Milestone

### Community 55 - "migrate-studio-invoices.mjs"
Cohesion: 0.48
Nodes (5): blobSnapshot(), main(), [mode, path], verifySnapshot(), writeBackup()

### Community 56 - "StudioWorkspace.tsx"
Cohesion: 0.11
Nodes (41): button, control, Editor(), Field(), FieldProps, Option, primary, studioLink (+33 more)

### Community 61 - "seo.ts"
Cohesion: 0.19
Nodes (25): BackToTop(), currentLocale(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH (+17 more)

### Community 64 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 65 - "vault.blog.tsx"
Cohesion: 0.23
Nodes (15): BlogBlocksEditor(), BlogAuthor, BlogCategory, blogMediaUrls(), uploadBlogMedia(), deleteStudioBlogPost(), getStudioBlogPosts(), notifyStudioStoreUpdated() (+7 more)

### Community 66 - "__root.tsx"
Cohesion: 0.09
Nodes (39): @tanstack/react-router, ContactForm(), DisciplineCircleMap(), ROOTS, coverTileImage(), DisciplinesMarquee(), LanguageSwitch(), HiddenPageNotice() (+31 more)

### Community 67 - "locale.ts"
Cohesion: 0.24
Nodes (10): DEFAULT_LOCALE, requestLocales, withRequestLocale(), ContentSnapshot, loadRequestPublishedSnapshot(), PublishedSnapshot, requestSnapshots, withRequestPublishedSnapshot() (+2 more)

### Community 79 - "server.ts"
Cohesion: 0.26
Nodes (8): consumeLastCapturedError(), renderErrorPage(), fetch(), getServerEntry(), isH3SwallowedErrorBody(), normalizeCatastrophicSsrResponse(), ServerEntry, errorMiddleware

## Knowledge Gaps
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `__root.tsx` to `$discipline.$specialty.index.tsx`, `blobCredentials`, `DedicatedPhotoView.tsx`, `about.tsx`, `dependencies`, `studio.server.ts`, `vault.site-content.tsx`, `package.json`, `vault.media.tsx`, `api.contact.ts`, `brand-discovery.tsx`, `InvoiceManager.tsx`, `local-media-db.ts`, `vault.media.tsx`, `locale.ts`, `AdaptiveThumb.tsx`, `vercel-private-content.server.ts`, `StudioWorkspace.tsx`, `admin.tsx`, `admin.blog.tsx`, `admin.index.tsx`, `seo.ts`, `admin.inventory.tsx`, `admin.invoices.tsx`, `vault.blog.tsx`, `admin.projects.tsx`, `vault.index.tsx`, `vault.invoices.tsx`, `vault.studio.tsx`, `vault.studio.index.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `react` connect `DedicatedPhotoView.tsx` to `$discipline.$specialty.index.tsx`, `ContactForm.tsx`, `about.tsx`, `dependencies`, `vault.site-content.tsx`, `package.json`, `vault.media.tsx`, `brand-discovery.tsx`, `cn`, `BinaryBannerCanvas.tsx`, `InvoiceManager.tsx`, `local-media-db.ts`, `local-media-db.ts`, `vault.media.tsx`, `locale.ts`, `AdaptiveThumb.tsx`, `published-store.ts`, `StudioWorkspace.tsx`, `seo.ts`, `vault.blog.tsx`, `__root.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `$discipline.$specialty.index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13032581453634084 - nodes in this community are weakly interconnected._
- **Why does `@vercel/blob` connect `vercel-private-content.server.ts` to `migrate-videos-to-vercel.mjs`, `blobCredentials`, `dependencies`, `ref_node_fs`, `test-vault-ssr-first-render.mjs`, `studio.server.ts`, `migrate-studio-invoices.mjs`, `package.json`, `vault.media.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `DedicatedPhotoView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13306451612903225 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03389830508474576 - nodes in this community are weakly interconnected._