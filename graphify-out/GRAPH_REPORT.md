# Graph Report - Creative Showcase Studio  (2026-12-15)

## Corpus Check
- 205 files · ~248,292 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1845 nodes · 4849 edges · 78 communities (68 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d29d941b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- lucide-react
- 20261208000100_studio.sql
- $discipline.$specialty.$project.index.tsx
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
- localizedText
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
- project-management-telegram.server.ts
- vault.media.tsx
- start.ts
- 20261210000400_vault_resources.sql
- vault.pages.tsx
- grow-to-band.mjs
- project-management.server.ts
- deploy.sh
- scripts
- compress-images.mjs
- resources-telegram.server.ts
- cn
- migrate-bilingual-content.mjs
- 20261112_vault_content.sql
- inventory-assets.ts
- studio-store.ts
- brand-discovery.tsx
- api.content.ts
- DedicatedPhotoView.tsx
- project-management-export.server.ts
- 20261208000300_studio_invoice_archive.sql
- index.tsx
- ProjectManagementInputError
- ref_node_assert
- published-store.ts
- photo-inventory.ts
- taxonomy.ts
- subscribeToVaultStore
- PairedBoxesEditor.tsx
- ref_node_fs
- api.contact.ts
- buildMediaLiveDetailUrl
- package.json
- projectManagementDb
- eslint.config.js
- LanguageSwitch.tsx
- vault.tsx
- published-seo.server.ts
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
- `CustomDatePickerProps` --references--> `Locale`  [EXTRACTED]
  src/components/CustomDatePicker.tsx → src/lib/locale.ts
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `Overview()` --indirect_call--> `activeProject()`  [INFERRED]
  src/components/vault/ProjectManagementWorkspace.tsx → src/lib/project-management-model.ts
- `projectReport()` --indirect_call--> `openTask()`  [INFERRED]
  src/lib/project-management-export.server.ts → src/lib/project-management-model.ts
- `notifyProjectManagementNote()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts

## Import Cycles
- None detected.

## Communities (78 total, 10 thin omitted)

### Community 1 - "lucide-react"
Cohesion: 0.13
Nodes (23): lucide-react, BlogBlocksEditor(), Props, VaultDeleteButton(), BLOG_CATEGORIES, BLOG_POSTS, BlogAuthor, BlogCategory (+15 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.10
Nodes (45): MediaUsageLink(), NotFoundPage(), PublishedPageLoading(), LiquidWaveSpinner(), HiddenPageNotice(), HiddenPageNoticeProps, UI_TYPE_REGISTRY, UITypeCode (+37 more)

### Community 4 - "__root.tsx"
Cohesion: 0.13
Nodes (16): getPublishedHydrationSnapshot(), requestSnapshot(), seedPublishedContent(), SITE_TITLE_DEFAULT, CloseIcon(), ErrorComponent(), Header(), HoverFooter (+8 more)

### Community 5 - "requireVaultAdmin"
Cohesion: 0.18
Nodes (12): @tanstack/react-router, client, readObject(), uploadMedia(), writeObject(), requireVaultAdmin(), Route, Route (+4 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.06
Nodes (73): EditProps, FlowRecordInspector(), TransactionEdit(), FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter() (+65 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (85): projectManagementHandlers, Route, Route, Route, Route, Route, Route, Route (+77 more)

### Community 9 - "about.tsx"
Cohesion: 0.07
Nodes (33): readPublishedSiteContent(), siteLocalized(), ABOUT_EDITORIAL_FIELDS, AboutPage(), CARPET_LOVERS_PHOTOS, CATEGORY, CATEGORY_FILTERS, CATEGORY_ICON (+25 more)

### Community 10 - "seo.ts"
Cohesion: 0.14
Nodes (37): @tanstack/react-start, Locale, withLocale(), notifyIndexNow(), absoluteUrl(), getSiteUrl(), jsonLdScript(), OG_IMAGE_HEIGHT (+29 more)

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
Nodes (25): dependencies, @aws-sdk/client-s3@^3.1190.0, @aws-sdk/lib-storage@^3.1190.0, html-to-image@^1.11.13, lucide-react@^0.575.0, mediabunny@^1.66.6, @radix-ui/react-dropdown-menu@^2.1.16, react@^19.2.0 (+17 more)

### Community 15 - "local-media-db.ts"
Cohesion: 0.28
Nodes (11): deleteMediaBlob(), getMediaObjectUrl(), inflightReads, isIndexedDbMediaUrl(), objectUrlCache, openBlobDb(), resolveImmediateMediaSrc(), findDuplicateImageInProject() (+3 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "localizedText"
Cohesion: 0.22
Nodes (34): buildLivePhotoViewState(), dedicatedPhotoHead(), synthesizePhotoFromVault(), resolveInventoryImage(), currentLocale(), localizedText(), getPhotoItemBySlugOrCode(), buildPhotoUrl() (+26 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "InvoiceManager.tsx"
Cohesion: 0.16
Nodes (17): SIGNATURE_DATA_URL, AdminInvoicesView(), readLocalCollection(), PrivateVaultData, PrivateVaultSnapshot, saveInvoiceArchive(), validatePrivateData(), loadPrivateVaultContent() (+9 more)

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "site-content.ts"
Cohesion: 0.11
Nodes (30): AboutMilestonesEditor(), AboutSkillsEditor(), aboutMilestones(), categories, CategoryKey, legacy, Milestone, sortMilestones() (+22 more)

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
Cohesion: 0.19
Nodes (11): react, COMPACT_STACK_LAYOUT, COMPACT_STACK_MOBILE, ExpandableGallery(), ExpandableGalleryProps, GalleryPhoto, STACK_LAYOUT, transition (+3 more)

### Community 27 - "localizedText"
Cohesion: 0.17
Nodes (21): BackToTop(), ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS (+13 more)

### Community 28 - "ref_node_fs"
Cohesion: 0.20
Nodes (4): EXTS, files, ROOT, walk()

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.16
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "disciplines.ts"
Cohesion: 0.20
Nodes (3): DisciplineCard, Discipline, echoPrimeVideos

### Community 31 - "uploadToCloudStorage"
Cohesion: 0.31
Nodes (6): processImageFile(), ProcessMediaOptions, processMediaUpload(), processVideoFile(), resizeCanvas(), SizedMediaResult

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "project-management-telegram.server.ts"
Cohesion: 0.19
Nodes (30): nextAction(), nextWeekday(), openTask(), getProject(), getSettings(), projectManagementRows(), projectTasks(), result() (+22 more)

### Community 34 - "vault.media.tsx"
Cohesion: 0.34
Nodes (12): managedMediaFromUrl(), pending(), queueMediaCleanup(), retryPendingMediaCleanup(), runMediaCleanup(), mediaUsageUrl(), waitForPublishedContentSave(), getAvailable4DigitCode() (+4 more)

### Community 35 - "start.ts"
Cohesion: 0.13
Nodes (23): consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState, requestLocales (+15 more)

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "vault.pages.tsx"
Cohesion: 0.20
Nodes (16): UI_TYPE_LIST, UI04_VideoShowcaseProps, VideoShowcaseCard(), VideoShowcaseItem, CloudUploadResult, publishInlineMedia(), sanitizeFileName(), uploadToCloudStorage() (+8 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.22
Nodes (7): all, EXTS, files, ROOTS, TARGET, under, walk()

### Community 39 - "project-management.server.ts"
Cohesion: 0.15
Nodes (24): readInvoiceArchive(), cents(), Client, decimal(), Entry, financeTotals(), FlowNode, InboxItem (+16 more)

### Community 40 - "deploy.sh"
Cohesion: 0.73
Nodes (5): activate(), as_builder(), probe(), deploy.sh script, tip()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "compress-images.mjs"
Cohesion: 0.29
Nodes (5): EXTS, files, oversized, ROOTS, walk()

### Community 43 - "resources-telegram.server.ts"
Cohesion: 0.18
Nodes (20): studioDatabase(), ProjectManagementDb, deleteResource(), resourceDescription(), resourceName(), resourceTags(), saveResource(), searchResources() (+12 more)

### Community 44 - "cn"
Cohesion: 0.06
Nodes (46): motion@^12.42.2, motion, AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount() (+38 more)

### Community 45 - "migrate-bilingual-content.mjs"
Cohesion: 0.73
Nodes (4): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs()

### Community 47 - "inventory-assets.ts"
Cohesion: 0.29
Nodes (7): assetEntries, AssetEntry, assetModules, byFileLower, byStem, matchAssetEntry(), resolveKnownAssetStem()

### Community 49 - "studio-store.ts"
Cohesion: 0.18
Nodes (18): getPublishedArray(), defaultProjectToStudioItem(), extractAssetFilename(), getCanonicalProjectSlug(), getCustomPhotoAssets(), getCustomPhotoMetadata(), getMergedPhotoInventory(), getPhotoDedupeKey() (+10 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.27
Nodes (8): PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL(), renderWhiteLogoDataUrl()

### Community 51 - "api.content.ts"
Cohesion: 0.25
Nodes (13): BlobContentSnapshot, readPublishedContent(), savePublishedContent(), commitSnapshot(), ContentSnapshot, PUBLIC_CONTENT_KEYS, validateSnapshot(), PublishedSnapshot (+5 more)

### Community 52 - "DedicatedPhotoView.tsx"
Cohesion: 0.18
Nodes (18): dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, computeClientPhotoState(), computeInitialPhotoState(), DedicatedPhotoView() (+10 more)

### Community 53 - "project-management-export.server.ts"
Cohesion: 0.10
Nodes (28): authorized(), headers, json(), RequestContext, csv(), Diagram, escapeHtml(), ExportFormat (+20 more)

### Community 59 - "index.tsx"
Cohesion: 0.38
Nodes (5): BinaryBannerCanvas(), Cell, drawShape(), GRID_SHADES, smooth()

### Community 61 - "ProjectManagementInputError"
Cohesion: 0.45
Nodes (16): projectManagementWrite(), saveProjectManagementAsset(), stagePayment(), taskMutation(), validatePayment(), amount(), choice(), currency() (+8 more)

### Community 62 - "ref_node_assert"
Cohesion: 0.22
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "published-store.ts"
Cohesion: 0.27
Nodes (17): PublishStatus(), announceContent(), content, CONTENT_STATUS_EVENT, contentStorage, discardPendingContentSave(), flushContentSave(), getContentStatus() (+9 more)

### Community 64 - "photo-inventory.ts"
Cohesion: 0.15
Nodes (14): DedicatedPhotoLoaderData, codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap (+6 more)

### Community 65 - "taxonomy.ts"
Cohesion: 0.21
Nodes (13): DISCIPLINE_4_MAP, DISCIPLINE_ALIASES, generate4PartPhotoCode(), getDiscipline4Code(), getProject4Code(), getSpecialty4Code(), KNOWN_DISCIPLINES, KNOWN_SPECIALTIES (+5 more)

### Community 66 - "subscribeToVaultStore"
Cohesion: 0.27
Nodes (8): CoverTile(), CoverTileProps, coverTileImage(), DisciplinesMarquee(), EqualCardItem, UI03_EqualCardsGridProps, DISCIPLINES, subscribeToVaultStore()

### Community 67 - "PairedBoxesEditor.tsx"
Cohesion: 0.19
Nodes (12): PageHeaderProps, KeyValuePair, PairedBoxesEditor(), PairedBoxesEditorProps, parsePairs(), serializedPairs(), VaultMediaItem, VaultPageItem (+4 more)

### Community 69 - "api.contact.ts"
Cohesion: 0.30
Nodes (11): takeRateLimit(), limitTelegramForm(), readPublicForm(), sendTelegram(), telegramMessageIds(), TelegramMessageRef, telegramRequest(), TelegramResult (+3 more)

### Community 70 - "buildMediaLiveDetailUrl"
Cohesion: 0.38
Nodes (11): looksLikeMediaCode(), redirectToCanonicalPath(), resolveDedicatedPhotoLoader(), getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), buildMediaLiveDetailUrl(), getMediaByCode() (+3 more)

### Community 71 - "package.json"
Cohesion: 0.13
Nodes (14): clsx@^2.1.1, jspdf@^4.2.1, @supabase/postgrest-js@^2.117.2, tailwind-merge@^3.5.0, @tanstack/router-plugin@^1.168.18, name, private, sideEffects (+6 more)

### Community 72 - "projectManagementDb"
Cohesion: 0.57
Nodes (5): projectManagementDb, sameSecret(), webhookSecret(), Route, Route

### Community 73 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, typescript-eslint@^8.56.1, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 74 - "LanguageSwitch.tsx"
Cohesion: 0.70
Nodes (3): LanguageSwitch(), switchLocaleUrl(), nearestEdge()

### Community 75 - "vault.tsx"
Cohesion: 0.31
Nodes (5): Logo(), supabase, Route, VaultLayout(), VaultSession

### Community 76 - "published-seo.server.ts"
Cohesion: 0.50
Nodes (4): collections, preparePublishedSeo(), RecordData, records()

### Community 86 - "vault-store.ts"
Cohesion: 0.18
Nodes (23): resolveKnownAssetFile(), echoPrimePoster(), extFromMediaSrc(), ManagedMedia, managedMediaPath(), resolveMediaTitle(), buildAssignedRoute(), buildDynamicMediaCode() (+15 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `requireVaultAdmin` to `lucide-react`, `$discipline.$specialty.$project.index.tsx`, `__root.tsx`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `seo.ts`, `package.json`, `InvoiceManager.tsx`, `site-content.ts`, `localizedText`, `vault.media.tsx`, `start.ts`, `vault.pages.tsx`, `resources-telegram.server.ts`, `cn`, `brand-discovery.tsx`, `api.content.ts`, `DedicatedPhotoView.tsx`, `project-management-export.server.ts`, `subscribeToVaultStore`, `api.contact.ts`, `buildMediaLiveDetailUrl`, `package.json`, `projectManagementDb`, `LanguageSwitch.tsx`, `vault.tsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `expandable-gallery.tsx` to `lucide-react`, `$discipline.$specialty.$project.index.tsx`, `__root.tsx`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `seo.ts`, `package.json`, `local-media-db.ts`, `InvoiceManager.tsx`, `site-content.ts`, `localizedText`, `vault.media.tsx`, `vault.pages.tsx`, `cn`, `brand-discovery.tsx`, `DedicatedPhotoView.tsx`, `index.tsx`, `published-store.ts`, `subscribeToVaultStore`, `PairedBoxesEditor.tsx`, `buildMediaLiveDetailUrl`, `package.json`, `LanguageSwitch.tsx`, `vault.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.12701612903225806 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `vault.media.tsx`, `$discipline.$specialty.$project.index.tsx`, `PairedBoxesEditor.tsx`, `__root.tsx`, `vault.pages.tsx`, `package.json`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `seo.ts`, `vault.tsx`, `cn`, `package.json`, `brand-discovery.tsx`, `DedicatedPhotoView.tsx`, `InvoiceManager.tsx`, `expandable-gallery.tsx`, `localizedText`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Should `$discipline.$specialty.$project.index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1025974025974026 - nodes in this community are weakly interconnected._