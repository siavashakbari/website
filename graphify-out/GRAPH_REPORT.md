# Graph Report - Creative Showcase Studio  (2026-12-10)

## Corpus Check
- 188 files · ~244,700 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 9, (none) 4, .woff2 3)

## Summary
- 1781 nodes · 4559 edges · 75 communities (66 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `29d0d3f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate-videos-to-vercel.mjs
- $discipline.$specialty.index.tsx
- studio-store.ts
- published-store.ts
- DedicatedPhotoView.tsx
- visual-identity-assets.ts
- $discipline.index.tsx
- routeTree.gen.ts
- about.tsx
- published-store.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- dependencies
- vault-store.ts
- audit-cross-system.mjs
- seo.ts
- compilerOptions
- components.json
- studio.server.ts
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
- api.private-content.ts
- recover-and-compress.mjs
- taxonomy.ts
- useLocale
- eslint.config.js
- cn
- start.ts
- grow-to-band.mjs
- __root.tsx
- package.json
- scripts
- compress-images.mjs
- migrate-studio-invoices.mjs
- AdaptiveThumb.tsx
- migrate-bilingual-content.mjs
- expandable-gallery.tsx
- photo-inventory.ts
- vault.blog.tsx
- about-skills.ts
- brand-discovery.tsx
- seo.ts
- ref_node_fs
- vercel-blob-content.server.ts
- telegram-api.server.ts
- @tanstack/react-router
- StudioWorkspace.tsx
- 20261112_vault_content.sql
- site-content.ts
- test-vault-ssr-first-render.mjs
- published-seo.server.ts
- blog-posts.ts
- LogoHoverEffect.tsx
- portfolio-schema.ts
- vault.tsx
- $discipline.$specialty.$project.index.tsx
- buildMediaLiveDetailUrl
- BinaryBannerCanvas.tsx
- morphing-text.tsx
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
- `FileRoutesById` --references--> `Route`  [EXTRACTED]
  src/routeTree.gen.ts → src/routes/__root.tsx
- `RootComponent()` --indirect_call--> `startPublishedContentSync()`  [INFERRED]
  src/routes/__root.tsx → src/lib/published-store.ts
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/StudioWorkspace.tsx → src/lib/studio-model.ts
- `notifyStudioNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/studio-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (75 total, 9 thin omitted)

### Community 1 - "migrate-videos-to-vercel.mjs"
Cohesion: 0.20
Nodes (6): blobOptions, clips, content, rewriteVideo(), site, snapshot

### Community 2 - "$discipline.$specialty.index.tsx"
Cohesion: 0.23
Nodes (30): buildLivePhotoViewState(), resolveInventoryImage(), getCanonicalProjectSlug(), getCustomPhotoMetadata(), getDeletedProjectIds(), getMergedPhotoInventory(), getPhotoItemBySlugOrCode(), getPhotosByProject() (+22 more)

### Community 3 - "studio-store.ts"
Cohesion: 0.10
Nodes (24): Project, contentStorage, isVercelContentBackend, CustomTaxonomyState, DEFAULT_TAXONOMY_DISCIPLINES, DEFAULT_TAXONOMY_SPECIALTIES, defaultProjectToStudioItem(), deleteCustomPhotoAsset() (+16 more)

### Community 4 - "published-store.ts"
Cohesion: 0.14
Nodes (22): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken(), invoiceDatabase(), PrivateVaultData (+14 more)

### Community 5 - "DedicatedPhotoView.tsx"
Cohesion: 0.23
Nodes (14): computeClientPhotoState(), computeInitialPhotoState(), DedicatedPhotoView(), formatSlugLabel(), isVideoAsset(), SiblingNavTarget, synthesizePhotoFromVault(), projects (+6 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "$discipline.index.tsx"
Cohesion: 0.13
Nodes (19): DedicatedPhotoLoaderData, UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, PageHeaderProps, KeyValuePair, getDeletedVaultPageKeys(), VaultMediaItem (+11 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (56): AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute, AdminRoute, AdminRouteChildren (+48 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (32): ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, createDefaultFilters() (+24 more)

### Community 10 - "published-store.ts"
Cohesion: 0.29
Nodes (16): PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, discardPendingContentSave(), flushContentSave(), getContentStatus(), hasPendingRecovery() (+8 more)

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
Nodes (20): dependencies, jspdf@^4.2.1, lucide-react@^0.575.0, mediabunny@^1.66.6, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0, @supabase/supabase-js@^2.117.2, tailwind-merge@^3.5.0 (+12 more)

### Community 15 - "vault-store.ts"
Cohesion: 0.06
Nodes (78): UI_TYPE_LIST, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), CloudUploadResult, publishInlineMedia(), sanitizeFileName() (+70 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "seo.ts"
Cohesion: 0.14
Nodes (13): CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale, OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH (+5 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "studio.server.ts"
Cohesion: 0.07
Nodes (107): csv(), escapeHtml(), ExportFormat, ExportMode, exportSignature(), flowReport(), permitsStudioExport(), PlannerRow (+99 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "vault.site-content.tsx"
Cohesion: 0.15
Nodes (17): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones() (+9 more)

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

### Community 27 - "react"
Cohesion: 0.26
Nodes (15): ContactForm(), ContactFormValues, TOPICS, readSiteContent(), SITE_SEED, siteField(), BehanceIcon(), Contact() (+7 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.29
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (11): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+3 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "api.private-content.ts"
Cohesion: 0.67
Nodes (3): headers, json(), Route

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 34 - "useLocale"
Cohesion: 0.11
Nodes (36): react, CoverTile(), CoverTileProps, DisciplineCircleMap(), ROOTS, coverTileImage(), DisciplinesMarquee(), NotFoundPage() (+28 more)

### Community 35 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 36 - "cn"
Cohesion: 0.17
Nodes (17): motion@^12.42.2, motion, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator (+9 more)

### Community 37 - "start.ts"
Cohesion: 0.15
Nodes (17): DEFAULT_LOCALE, localeFromPath(), requestLocales, withRequestLocale(), stripLocale(), ContentSnapshot, loadRequestPublishedSnapshot(), PublishedSnapshot (+9 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "__root.tsx"
Cohesion: 0.13
Nodes (16): LanguageSwitch(), getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), CloseIcon(), computeVisibleNavItems(), Header(), HoverFooter (+8 more)

### Community 40 - "package.json"
Cohesion: 0.15
Nodes (12): clsx@^2.1.1, html-to-image@^1.11.13, react-dom@^19.2.0, tw-animate-css@^1.3.4, name, private, sideEffects, type (+4 more)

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
Nodes (27): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), GalleryMediaItem (+19 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.27
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 46 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 47 - "photo-inventory.ts"
Cohesion: 0.24
Nodes (9): codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap, stemMap (+1 more)

### Community 48 - "vault.blog.tsx"
Cohesion: 0.29
Nodes (12): BlogBlocksEditor(), BlogAuthor, BlogCategory, blogMediaUrls(), uploadBlogMedia(), deleteStudioBlogPost(), getStudioBlogPosts(), saveStudioBlogPost() (+4 more)

### Community 49 - "about-skills.ts"
Cohesion: 0.19
Nodes (8): browser(), aboutSkills(), defaults, Skill, skillRatings, Localized, SiteContent, SiteField

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.24
Nodes (9): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl() (+1 more)

### Community 51 - "seo.ts"
Cohesion: 0.18
Nodes (25): BackToTop(), detectedScript(), isNonPublicPath(), LocaleState, localizedText(), switchLocaleUrl(), withLocale(), nearestEdge() (+17 more)

### Community 53 - "vercel-blob-content.server.ts"
Cohesion: 0.16
Nodes (22): @supabase/supabase-js, @vercel/blob, blobCredentials(), collections, notifyIndexNow(), preparePublishedSeo(), RecordData, records() (+14 more)

### Community 54 - "telegram-api.server.ts"
Cohesion: 0.39
Nodes (6): telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 55 - "@tanstack/react-router"
Cohesion: 0.09
Nodes (19): @tanstack/react-router, Route, Route, Route, Route, Route, Route, Route (+11 more)

### Community 56 - "StudioWorkspace.tsx"
Cohesion: 0.08
Nodes (58): lucide-react, EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom() (+50 more)

### Community 59 - "site-content.ts"
Cohesion: 0.26
Nodes (11): validateMilestones(), validateSkills(), isLocalized(), previousLandingCopy, publishSiteContent(), readPublishedSiteContent(), SITE_CONTENT_KEY, SiteLink (+3 more)

### Community 60 - "test-vault-ssr-first-render.mjs"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 61 - "published-seo.server.ts"
Cohesion: 0.23
Nodes (9): @tanstack/react-start@^1.169.4, @tanstack/react-start, consumeLastCapturedError(), renderErrorPage(), fetch(), getServerEntry(), isH3SwallowedErrorBody(), normalizeCatastrophicSsrResponse() (+1 more)

### Community 62 - "blog-posts.ts"
Cohesion: 0.20
Nodes (6): BLOG_CATEGORIES, BLOG_POSTS, BlogCategoryMeta, BlogPost, BlogSection, DEFAULT_AUTHOR

### Community 63 - "LogoHoverEffect.tsx"
Cohesion: 0.39
Nodes (6): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), FooterBackgroundGradient()

### Community 64 - "portfolio-schema.ts"
Cohesion: 0.22
Nodes (8): DISCIPLINE_CODE_MAP, DISCIPLINE_QUICK_TAGS, DISCIPLINE_ROLE_MATRIX, DisciplineCode, DisciplineRoleDefinition, DisciplineSlug, ProjectCaseStudy, VisualAsset

### Community 65 - "vault.tsx"
Cohesion: 0.36
Nodes (5): Logo(), supabase, Route, VaultLayout(), VaultSession

### Community 66 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.25
Nodes (17): dedicatedPhotoHead(), looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader(), projectBackButtonClass, projectBackButtonMobileClass, currentLocale(), isContentReady() (+9 more)

### Community 67 - "buildMediaLiveDetailUrl"
Cohesion: 0.50
Nodes (7): getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), buildMediaLiveDetailUrl(), getMediaByCode(), PendingShortCodeRedirect(), Route

### Community 68 - "BinaryBannerCanvas.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 69 - "morphing-text.tsx"
Cohesion: 0.53
Nodes (5): MorphingText(), MorphingTextProps, SvgFilters(), Texts(), useMorphingText()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `$discipline.$specialty.index.tsx`, `published-store.ts`, `DedicatedPhotoView.tsx`, `$discipline.index.tsx`, `about.tsx`, `dependencies`, `vault-store.ts`, `studio.server.ts`, `vault.site-content.tsx`, `react`, `api.private-content.ts`, `useLocale`, `start.ts`, `__root.tsx`, `package.json`, `AdaptiveThumb.tsx`, `vault.blog.tsx`, `brand-discovery.tsx`, `seo.ts`, `vercel-blob-content.server.ts`, `telegram-api.server.ts`, `StudioWorkspace.tsx`, `vault.tsx`, `$discipline.$specialty.$project.index.tsx`, `buildMediaLiveDetailUrl`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006711409395973154 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useLocale` to `$discipline.$specialty.index.tsx`, `published-store.ts`, `DedicatedPhotoView.tsx`, `$discipline.index.tsx`, `about.tsx`, `published-store.ts`, `dependencies`, `vault-store.ts`, `seo.ts`, `vault.site-content.tsx`, `react`, `cn`, `__root.tsx`, `package.json`, `AdaptiveThumb.tsx`, `expandable-gallery.tsx`, `vault.blog.tsx`, `brand-discovery.tsx`, `seo.ts`, `StudioWorkspace.tsx`, `LogoHoverEffect.tsx`, `vault.tsx`, `$discipline.$specialty.$project.index.tsx`, `buildMediaLiveDetailUrl`, `BinaryBannerCanvas.tsx`, `morphing-text.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `studio-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `StudioWorkspace.tsx` to `vault.tsx`, `useLocale`, `$discipline.$specialty.$project.index.tsx`, `cn`, `DedicatedPhotoView.tsx`, `published-store.ts`, `__root.tsx`, `package.json`, `about.tsx`, `dependencies`, `expandable-gallery.tsx`, `vault.blog.tsx`, `seo.ts`, `vault-store.ts`, `seo.ts`, `brand-discovery.tsx`, `react`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `published-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13548387096774195 - nodes in this community are weakly interconnected._
- **Should `visual-identity-assets.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03508771929824561 - nodes in this community are weakly interconnected._