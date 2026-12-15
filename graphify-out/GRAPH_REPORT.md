# Graph Report - Creative Showcase Studio  (2026-12-15)

## Corpus Check
- 205 files · ~247,987 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1844 nodes · 4841 edges · 71 communities (61 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed44902c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- blog-posts.ts
- 20261208000100_studio.sql
- DedicatedPhotoView.tsx
- __root.tsx
- requireVaultAdmin
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- seo.ts
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- package.json
- local-media-db.ts
- audit-cross-system.mjs
- react
- compilerOptions
- components.json
- InvoiceManager.tsx
- test-all-routes-live.mjs
- site-content.ts
- ping
- devDependencies
- vite.config.ts
- expandable-gallery.tsx
- localizedText
- ref_node_fs
- extract-dominant-colors.mjs
- disciplines.ts
- uploadToCloudStorage
- recover-and-compress.mjs
- FileRoutesByPath
- vault.media.tsx
- start.ts
- 20261210000400_vault_resources.sql
- vault.pages.tsx
- grow-to-band.mjs
- UI02_HorizontalScroll.tsx
- deploy.sh
- scripts
- compress-images.mjs
- api.project-management.ts
- cn
- migrate-bilingual-content.mjs
- 20261112_vault_content.sql
- inventory-assets.ts
- LogoHoverEffect.tsx
- brand-discovery.tsx
- vault.project-management.projects.$projectId.tsx
- watch.$videoId.tsx
- project-management.server.ts
- 20261208000300_studio_invoice_archive.sql
- index.tsx
- ref_node_assert
- published-store.ts
- UI04_VideoShowcase.tsx
- lucide-react
- @tanstack/react-router
- api.contact.ts
- package.json
- eslint.config.js
- vault.tsx
- vault-store.ts

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 64 edges
2. `useLocale()` - 56 edges
3. `localizedText()` - 52 edges
4. `FileRoutesByPath` - 50 edges
5. `react` - 47 edges
6. `normalizeProjectSlug()` - 37 edges
7. `withLocale()` - 36 edges
8. `currentLocale()` - 35 edges
9. `ProjectManagementInputError` - 34 edges
10. `isContentReady()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `PageHeaderProps` --references--> `KeyValuePair`  [EXTRACTED]
  src/components/ui-types/PageHeader.tsx → src/components/vault/PairedBoxesEditor.tsx
- `ProjectManagementProject()` --calls--> `ProjectManagementWorkspace()`  [EXTRACTED]
  src/routes/vault.project-management.projects.$projectId.tsx → src/components/vault/ProjectManagementWorkspace.tsx
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (71 total, 10 thin omitted)

### Community 1 - "blog-posts.ts"
Cohesion: 0.16
Nodes (11): BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory, BlogCategoryMeta, BlogPost, BlogSection, DEFAULT_AUTHOR (+3 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "DedicatedPhotoView.tsx"
Cohesion: 0.05
Nodes (139): buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), dedicatedPhotoHead(), DedicatedPhotoLoaderData, DedicatedPhotoView(), formatSlugLabel(), isVideoAsset() (+131 more)

### Community 4 - "__root.tsx"
Cohesion: 0.13
Nodes (15): Logo(), seedPublishedContent(), SITE_TITLE_DEFAULT, CloseIcon(), ErrorComponent(), Header(), HoverFooter, isDisciplinePath() (+7 more)

### Community 5 - "requireVaultAdmin"
Cohesion: 0.16
Nodes (13): saveInvoiceArchive(), validatePrivateData(), client, readObject(), uploadMedia(), writeObject(), requireVaultAdmin(), Route (+5 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.07
Nodes (69): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+61 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (66): Route, Route, AboutRoute, AdminBlogRoute, AdminIndexRoute, AdminInventoryRoute, AdminInvoicesRoute, AdminProjectsRoute (+58 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (33): ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON, COPY, createDefaultFilters() (+25 more)

### Community 10 - "seo.ts"
Cohesion: 0.14
Nodes (32): @tanstack/react-start, VideoShowcaseCard(), isNonPublicPath(), withLocale(), collections, notifyIndexNow(), RecordData, absoluteUrl() (+24 more)

### Community 11 - "generate-sitemap.mjs"
Cohesion: 0.10
Nodes (23): allEntries, assetPages, blogMatches, blogPages, blogPostsFile, buildDynamicCode(), cleanSegment(), escapeXml() (+15 more)

### Community 12 - "test-all-vault-connectivity.mjs"
Cohesion: 0.09
Nodes (23): cleanSegment(), codeSet, __dirname, endMatch, errors, fieldOptionsSet, __filename, invContent (+15 more)

### Community 13 - "generate-architecture-map.mjs"
Cohesion: 0.11
Nodes (22): arrayStr, buildDynamicCode(), cleanSegment(), __dirname, endMatch, extFromSrc(), __filename, initPagesMatch (+14 more)

### Community 14 - "package.json"
Cohesion: 0.08
Nodes (24): dependencies, @aws-sdk/lib-storage@^3.1190.0, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, mediabunny@^1.66.6, motion@^12.42.2 (+16 more)

### Community 15 - "local-media-db.ts"
Cohesion: 0.31
Nodes (8): getMediaObjectUrl(), inflightReads, objectUrlCache, openBlobDb(), resolveImmediateMediaSrc(), findDuplicateImageInProject(), sameImage(), sampleImage()

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "react"
Cohesion: 0.33
Nodes (11): react, BackToTop(), jsonLdScript(), pageHead(), getBlogPostBySlug(), getMergedBlogPosts(), BlogIndexPage(), Route (+3 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "InvoiceManager.tsx"
Cohesion: 0.18
Nodes (15): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), PrivateVaultData, PrivateVaultSnapshot, loadPrivateVaultContent(), savePrivateVaultContent(), requireVaultToken() (+7 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "site-content.ts"
Cohesion: 0.09
Nodes (25): browser(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones(), validateMilestones() (+17 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, prettier@^3.7.3, @types/node@^22.16.5, @types/react@^19.2.0, @types/react-dom@^19.2.0, typescript@^5.8.3 (+7 more)

### Community 25 - "vite.config.ts"
Cohesion: 0.13
Nodes (13): @tailwindcss/vite@^4.2.1, vite-tsconfig-paths@^6.0.2, nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, @tailwindcss/vite, vite (+5 more)

### Community 26 - "expandable-gallery.tsx"
Cohesion: 0.24
Nodes (8): COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition, useOutsideClick()

### Community 27 - "localizedText"
Cohesion: 0.19
Nodes (22): ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), previousLandingCopy, readPublishedSiteContent(), readSiteContent(), SITE_SEED (+14 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.17
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.18
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.18
Nodes (4): DisciplineCard, DISCIPLINES, Discipline, echoPrimeVideos

### Community 31 - "uploadToCloudStorage"
Cohesion: 0.20
Nodes (11): uploadBlogMedia(), CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage(), processImageFile(), ProcessMediaOptions, processMediaUpload() (+3 more)

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "FileRoutesByPath"
Cohesion: 0.08
Nodes (15): Route, Route, Route, Route, Route, Route, Route, Route (+7 more)

### Community 34 - "vault.media.tsx"
Cohesion: 0.29
Nodes (13): KeyValuePair, ManagedMedia, managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), getAvailable4DigitCode() (+5 more)

### Community 35 - "start.ts"
Cohesion: 0.07
Nodes (36): consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, localeFromPath(), LocaleState, requestLocales, withRequestLocale(), stripLocale() (+28 more)

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "vault.pages.tsx"
Cohesion: 0.24
Nodes (15): UI_TYPE_LIST, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), resolveVideoPoster(), useResolvedMediaSrc(), MediaCard() (+7 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "UI02_HorizontalScroll.tsx"
Cohesion: 0.48
Nodes (6): GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps

### Community 40 - "deploy.sh"
Cohesion: 0.73
Nodes (5): activate(), as_builder(), probe(), deploy.sh script, tip()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "api.project-management.ts"
Cohesion: 0.40
Nodes (3): projectManagementHandlers, Route, Route

### Community 44 - "cn"
Cohesion: 0.16
Nodes (17): DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent (+9 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.57
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 47 - "inventory-assets.ts"
Cohesion: 0.12
Nodes (23): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), UI01_VerticalScrollProps (+15 more)

### Community 49 - "LogoHoverEffect.tsx"
Cohesion: 0.39
Nodes (6): HoverFooter(), clientToSvgPoint(), LOGO_PATHS, LogoHoverEffect(), screenPxToSvgRadius(), FooterBackgroundGradient()

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 52 - "watch.$videoId.tsx"
Cohesion: 0.39
Nodes (7): dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, videoDetails(), WatchVideoPage()

### Community 53 - "project-management.server.ts"
Cohesion: 0.05
Nodes (128): studioDatabase(), readInvoiceArchive(), authorized(), headers, json(), RequestContext, csv(), Diagram (+120 more)

### Community 59 - "index.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 62 - "ref_node_assert"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "published-store.ts"
Cohesion: 0.19
Nodes (23): PublishedPageLoading(), LiquidWaveSpinner(), PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, contentStorage, discardPendingContentSave() (+15 more)

### Community 64 - "UI04_VideoShowcase.tsx"
Cohesion: 0.25
Nodes (7): motion, CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, UI04_VideoShowcaseProps, VideoShowcaseItem, Locale

### Community 65 - "lucide-react"
Cohesion: 0.22
Nodes (13): lucide-react, AboutMilestonesEditor(), AboutSkillsEditor(), BlogBlocksEditor(), Props, VaultDeleteButton(), blogMediaUrls(), waitForPublishedContentSave() (+5 more)

### Community 66 - "@tanstack/react-router"
Cohesion: 0.19
Nodes (14): @tanstack/react-router, CoverTile(), CoverTileProps, coverTileImage(), DisciplinesMarquee(), LanguageSwitch(), HiddenPageNoticeProps, PageHeaderProps (+6 more)

### Community 69 - "api.contact.ts"
Cohesion: 0.39
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 71 - "package.json"
Cohesion: 0.12
Nodes (16): @aws-sdk/client-s3@^3.1190.0, @radix-ui/react-dropdown-menu@^2.1.16, @supabase/postgrest-js@^2.117.2, @supabase/supabase-js@^2.117.2, @tanstack/react-query@^5.101.1, @tanstack/router-plugin@^1.168.18, name, private (+8 more)

### Community 73 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 75 - "vault.tsx"
Cohesion: 0.33
Nodes (4): supabase, Route, VaultLayout(), VaultSession

### Community 86 - "vault-store.ts"
Cohesion: 0.16
Nodes (31): deleteMediaBlob(), isIndexedDbMediaUrl(), extFromMediaSrc(), managedMediaPath(), resolveMediaTitle(), notifyStudioStoreUpdated(), addDeletedKeys(), buildAssignedRoute() (+23 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `DedicatedPhotoView.tsx`, `__root.tsx`, `requireVaultAdmin`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `seo.ts`, `package.json`, `react`, `InvoiceManager.tsx`, `site-content.ts`, `localizedText`, `FileRoutesByPath`, `vault.media.tsx`, `start.ts`, `vault.pages.tsx`, `UI02_HorizontalScroll.tsx`, `api.project-management.ts`, `inventory-assets.ts`, `brand-discovery.tsx`, `vault.project-management.projects.$projectId.tsx`, `watch.$videoId.tsx`, `project-management.server.ts`, `lucide-react`, `api.contact.ts`, `package.json`, `vault.tsx`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `DedicatedPhotoView.tsx`, `__root.tsx`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `package.json`, `local-media-db.ts`, `InvoiceManager.tsx`, `site-content.ts`, `expandable-gallery.tsx`, `localizedText`, `vault.media.tsx`, `vault.pages.tsx`, `UI02_HorizontalScroll.tsx`, `cn`, `inventory-assets.ts`, `LogoHoverEffect.tsx`, `brand-discovery.tsx`, `index.tsx`, `published-store.ts`, `UI04_VideoShowcase.tsx`, `lucide-react`, `@tanstack/react-router`, `package.json`, `vault.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `UI04_VideoShowcase.tsx`, `@tanstack/react-router`, `DedicatedPhotoView.tsx`, `__root.tsx`, `vault.pages.tsx`, `vault.media.tsx`, `package.json`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `vault.tsx`, `cn`, `package.json`, `react`, `brand-discovery.tsx`, `InvoiceManager.tsx`, `watch.$videoId.tsx`, `expandable-gallery.tsx`, `localizedText`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `DedicatedPhotoView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.050674815380697735 - nodes in this community are weakly interconnected._
- **Should `__root.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._