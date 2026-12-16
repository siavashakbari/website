# Graph Report - Creative Showcase Studio  (2026-12-16)

## Corpus Check
- 221 files · ~254,010 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: .ttf 9, (none) 4, .css 4)

## Summary
- 1957 nodes · 5135 edges · 72 communities (63 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b79ddbf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projects.ts
- vault.site-content.tsx
- 20261208000100_studio.sql
- dedicated-photo.ts
- project-management-export.server.ts
- seo.ts
- visual-identity-assets.ts
- ProjectManagementWorkspace.tsx
- routeTree.gen.ts
- about.tsx
- AboutPage
- generate-sitemap.mjs
- test-all-vault-connectivity.mjs
- generate-architecture-map.mjs
- package.json
- $discipline.$specialty.$project.index.tsx
- audit-cross-system.mjs
- ref_node_assert
- compilerOptions
- components.json
- about-milestones.ts
- test-all-routes-live.mjs
- delivery-store.server.ts
- ping
- photo-inventory.ts
- project-management-telegram.server.ts
- project-management-model.ts
- lucide-react
- about-skills.ts
- extract-dominant-colors.mjs
- DisciplinesMarquee.tsx
- SelectedWork
- recover-and-compress.mjs
- site-content.ts
- studio-store.ts
- 20261210000400_vault_resources.sql
- @tanstack/react-router
- grow-to-band.mjs
- InvoiceManager.tsx
- deploy.sh
- scripts
- published-store.ts
- start.ts
- cn
- vault.assets-delivery.tsx
- 20261112_vault_content.sql
- react
- brand-discovery.tsx
- vault.media.tsx
- studioDatabase
- ProjectManagementInputError
- 20261208000300_studio_invoice_archive.sql
- BinaryBannerCanvas.tsx
- ref_node_assert
- check-published-connectivity.mjs
- api.contact.ts
- local-media-db.ts
- $discipline.$specialty.index.tsx
- ui-types/index.ts
- FlowViewport
- eslint.config.js
- __root.tsx
- DedicatedPhotoView.tsx
- storage.server.ts
- vault-store.ts
- vite.config.ts

## God Nodes (most connected - your core abstractions)
1. `@tanstack/react-router` - 68 edges
2. `useLocale()` - 56 edges
3. `FileRoutesByPath` - 54 edges
4. `localizedText()` - 53 edges
5. `react` - 51 edges
6. `normalizeProjectSlug()` - 36 edges
7. `withLocale()` - 36 edges
8. `currentLocale()` - 35 edges
9. `isContentReady()` - 35 edges
10. `ProjectManagementInputError` - 34 edges

## Surprising Connections (you probably didn't know these)
- `send()` --calls--> `save()`  [EXTRACTED]
  scripts/test-assets-delivery.mjs → src/lib/delivery-store.server.ts
- `getRouter()` --indirect_call--> `NotFoundPage()`  [INFERRED]
  src/router.tsx → src/components/NotFoundPage.tsx
- `notifyProjectManagementTask()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `receiveProjectManagementTelegram()` --indirect_call--> `fetch()`  [INFERRED]
  src/lib/project-management-telegram.server.ts → src/server.ts
- `ProjectManagementProject()` --calls--> `ProjectManagementWorkspace()`  [EXTRACTED]
  src/routes/vault.project-management.projects.$projectId.tsx → src/components/vault/ProjectManagementWorkspace.tsx

## Import Cycles
- None detected.

## Communities (72 total, 9 thin omitted)

### Community 1 - "vault.site-content.tsx"
Cohesion: 0.19
Nodes (12): AboutMilestonesEditor(), AboutSkillsEditor(), getAboutEditorialSeedFields(), aboutMilestones(), sortMilestones(), aboutSkills(), appearanceSettings, SitePageId (+4 more)

### Community 2 - "20261208000100_studio.sql"
Cohesion: 0.07
Nodes (30): public.studio_activity, public.studio_clients, public.studio_daily_digests, public.studio_entries, public.studio_inbox, public.studio_invoice_links, public.studio_projects, public.studio_rate_limits (+22 more)

### Community 3 - "dedicated-photo.ts"
Cohesion: 0.19
Nodes (22): getPhotoByCode(), getPhotoBySeoSlug(), getPhotoByStem(), buildLivePhotoViewState(), computeClientPhotoState(), computeInitialPhotoState(), formatSlugLabel(), looksLikeMediaCode() (+14 more)

### Community 4 - "project-management-export.server.ts"
Cohesion: 0.14
Nodes (15): csv(), Diagram, escapeHtml(), ExportFormat, ExportMode, exportSignature(), flowHtml(), flowPdf() (+7 more)

### Community 5 - "seo.ts"
Cohesion: 0.13
Nodes (27): @tanstack/react-start, CustomDatePickerProps, MONTH_NAMES, WEEK_DAYS, Locale, notifyIndexNow(), absoluteUrl(), getSiteUrl() (+19 more)

### Community 6 - "visual-identity-assets.ts"
Cohesion: 0.04
Nodes (3): CoupledOption, CoupledPair, MoodboardItem

### Community 7 - "ProjectManagementWorkspace.tsx"
Cohesion: 0.16
Nodes (34): TransactionEdit(), Editor(), Field(), RemoveRecord(), BoardImage(), ClientEditor(), Clients(), Download (+26 more)

### Community 8 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (75): Route, Route, Route, Route, Route, AboutRoute, AdminBlogRoute, AdminIndexRoute (+67 more)

### Community 9 - "about.tsx"
Cohesion: 0.08
Nodes (18): ABOUT_EDITORIAL_FIELDS, CATEGORY, CATEGORY_FILTERS, editableAboutIds, FILTER_OPTIONS, FilterKey, Localized, CARPET_LOVERS_PHOTOS (+10 more)

### Community 10 - "AboutPage"
Cohesion: 0.31
Nodes (10): createDefaultFilters(), AboutPage(), durationCapsuleHeight(), Hero(), SkillColumn(), SkillsSection(), t(), Timeline() (+2 more)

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
Cohesion: 0.07
Nodes (40): dependencies, @aws-sdk/client-s3@^3.1190.0, @aws-sdk/lib-storage@^3.1190.0, clsx@^2.1.1, html-to-image@^1.11.13, jspdf@^4.2.1, lucide-react@^0.575.0, mediabunny@^1.66.6 (+32 more)

### Community 15 - "$discipline.$specialty.$project.index.tsx"
Cohesion: 0.30
Nodes (22): DisciplinesMarquee(), dedicatedPhotoHead(), resolveInventoryImage(), currentLocale(), localizedText(), pageHead(), getPageByRoute(), getVaultPages() (+14 more)

### Community 16 - "audit-cross-system.mjs"
Cohesion: 0.11
Nodes (18): cleanSegment(), __dirname, endMatch, invContent, invItems, issues, normalizeProjectSlug(), prjContent (+10 more)

### Community 17 - "ref_node_assert"
Cohesion: 0.12
Nodes (9): ifMissing(), isPersian(), migrateBilingualSnapshot(), normalizePairs(), a, b, c, browser() (+1 more)

### Community 18 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+11 more)

### Community 19 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 20 - "about-milestones.ts"
Cohesion: 0.32
Nodes (6): categories, CategoryKey, legacy, Milestone, Localized, SiteContent

### Community 21 - "test-all-routes-live.mjs"
Cohesion: 0.17
Nodes (13): cleanSegment(), __dirname, fetchWithTimeout(), __filename, getFreePort(), main(), normalizeProjectSlug(), parseTestRoutes() (+5 more)

### Community 22 - "delivery-store.server.ts"
Cohesion: 0.15
Nodes (26): logo, send(), handleDelivery(), page(), serveDelivery(), attempts, brands(), check() (+18 more)

### Community 23 - "ping"
Cohesion: 0.12
Nodes (15): SUPABASE_KEY, SUPABASE_URL, jobs, ping, name, on, schedule, workflow_dispatch (+7 more)

### Community 24 - "photo-inventory.ts"
Cohesion: 0.16
Nodes (13): codeMap, computeItemSeoSlug(), CustomCreditField, PHOTO_INVENTORY, PhotoInventoryItem, slugifyValue(), slugMap, stemMap (+5 more)

### Community 25 - "project-management-telegram.server.ts"
Cohesion: 0.14
Nodes (36): projectReport(), signProjectManagementExport(), activeProject(), nextAction(), nextWeekday(), openTask(), getProject(), getSettings() (+28 more)

### Community 26 - "project-management-model.ts"
Cohesion: 0.08
Nodes (43): EditProps, FlowRecordInspector(), Item, ProjectFlow(), saveLink(), select(), button, control (+35 more)

### Community 27 - "lucide-react"
Cohesion: 0.23
Nodes (18): lucide-react, ContactForm(), ContactFormValues, TOPICS, CustomDatePicker(), readSiteContent(), SITE_SEED, SiteField (+10 more)

### Community 28 - "about-skills.ts"
Cohesion: 0.60
Nodes (3): defaults, Skill, skillRatings

### Community 29 - "extract-dominant-colors.mjs"
Cohesion: 0.16
Nodes (12): analyze(), assetsRoot, __dirname, EXT, files, isNearWhiteOrBlack(), map, outFile (+4 more)

### Community 30 - "DisciplinesMarquee.tsx"
Cohesion: 0.08
Nodes (23): coverSources(), coverTileImage(), previews, DisciplineCard, DISCIPLINES, Discipline, echoPrimeVideos, assetEntries (+15 more)

### Community 31 - "SelectedWork"
Cohesion: 0.70
Nodes (5): SelectedWork(), WorkImage(), WorkLink(), WorkMetadata(), WorkOrbit()

### Community 32 - "recover-and-compress.mjs"
Cohesion: 0.31
Nodes (10): compressToBand(), encodeCandidate(), extractBlob(), git(), listHqImages(), main(), RECOVER_DIR, resolveWorkingPath() (+2 more)

### Community 33 - "site-content.ts"
Cohesion: 0.23
Nodes (12): validateMilestones(), validateSkills(), SITE_TITLE_DEFAULT, isLocalized(), previousLandingCopy, publishSiteContent(), readPublishedSiteContent(), SITE_CONTENT_KEY (+4 more)

### Community 34 - "studio-store.ts"
Cohesion: 0.12
Nodes (37): contentStorage, defaultProjectToStudioItem(), extractAssetFilename(), getCanonicalProjectSlug(), getCustomPhotoAssets(), getCustomPhotoMetadata(), getDeletedProjectIds(), getMergedPhotoInventory() (+29 more)

### Community 36 - "20261210000400_vault_resources.sql"
Cohesion: 0.38
Nodes (4): public.vault_resource_telegram_sessions, public.vault_resources, public.vault_search_resources(), vault_resources_recent

### Community 37 - "@tanstack/react-router"
Cohesion: 0.07
Nodes (20): projectManagementHandlers, Route, Route, Route, Route, Route, Route, Route (+12 more)

### Community 38 - "grow-to-band.mjs"
Cohesion: 0.12
Nodes (12): EXTS, files, oversized, ROOTS, walk(), all, EXTS, files (+4 more)

### Community 39 - "InvoiceManager.tsx"
Cohesion: 0.10
Nodes (26): @tanstack/react-query@^5.101.1, @tanstack/react-query, SIGNATURE_DATA_URL, Logo(), AdminInvoicesView(), readLocalCollection(), PrivateVaultData, PrivateVaultSnapshot (+18 more)

### Community 40 - "deploy.sh"
Cohesion: 0.73
Nodes (5): activate(), as_builder(), probe(), deploy.sh script, tip()

### Community 41 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, dev, format, lint, optimize:images, preview

### Community 42 - "published-store.ts"
Cohesion: 0.11
Nodes (38): PublishedPageLoading(), LiquidWaveSpinner(), PublishStatus(), BlobContentSnapshot, readPublishedContent(), savePublishedContent(), preparePublishedSeo(), records() (+30 more)

### Community 43 - "start.ts"
Cohesion: 0.14
Nodes (23): consumeLastCapturedError(), renderErrorPage(), DEFAULT_LOCALE, detectedScript(), isNonPublicPath(), localeFromPath(), LocaleState, requestLocales (+15 more)

### Community 44 - "cn"
Cohesion: 0.06
Nodes (44): AdaptiveThumb(), AdaptiveThumbProps, GalleryLoadContext, GalleryLoadContextValue, GalleryLoadProvider(), useGalleryColumnCount(), useGalleryLoad(), HoverFooter() (+36 more)

### Community 45 - "vault.assets-delivery.tsx"
Cohesion: 0.23
Nodes (13): adminEndpoint, Brand, Card, Format, portal, BrandFields(), CardFields(), Delivery() (+5 more)

### Community 49 - "react"
Cohesion: 0.38
Nodes (10): react, BackToTop(), BlogCover(), jsonLdScript(), getBlogPostBySlug(), getMergedBlogPosts(), BlogIndexPage(), Route (+2 more)

### Community 50 - "brand-discovery.tsx"
Cohesion: 0.23
Nodes (9): jspdf, PEYDA_BASE64, COUPLED_LOGO_PAIRS, MOODBOARD_GRID_IMAGES, BrandDiscoveryPage(), submitAutomatically(), getLowQualityBase64(), hasRTL() (+1 more)

### Community 51 - "vault.media.tsx"
Cohesion: 0.05
Nodes (69): UI_TYPE_LIST, PageHeaderProps, ArrangeMedia(), cleanup(), drag(), drop(), highlight(), paint() (+61 more)

### Community 52 - "studioDatabase"
Cohesion: 0.25
Nodes (12): studioDatabase(), readInvoiceArchive(), saveInvoiceArchive(), validatePrivateData(), cents(), decimal(), financeTotals(), invoiceSummaries() (+4 more)

### Community 53 - "ProjectManagementInputError"
Cohesion: 0.11
Nodes (54): authorized(), headers, json(), RequestContext, projectManagementBackup(), Entry, TaskRecord, InvoiceLink (+46 more)

### Community 59 - "BinaryBannerCanvas.tsx"
Cohesion: 0.36
Nodes (6): BinaryBannerCanvas(), Cell, digitAtlas(), drawShape(), GRID_SHADES, smooth()

### Community 62 - "ref_node_assert"
Cohesion: 0.20
Nodes (8): blog, blogs, media, pages, photo, project, site, siteContent

### Community 63 - "check-published-connectivity.mjs"
Cohesion: 0.18
Nodes (8): codes, { content, revision }, hidden, locations, media, pages, routes, sitemap

### Community 64 - "api.contact.ts"
Cohesion: 0.36
Nodes (8): limitTelegramForm(), readPublicForm(), telegramMessageIds(), TelegramMessageRef, TelegramResult, Route, ContactPayload, Route

### Community 65 - "local-media-db.ts"
Cohesion: 0.12
Nodes (28): motion@^12.42.2, motion, UI04_VideoShowcase(), UI04_VideoShowcaseProps, VideoShowcaseCard, VideoShowcaseItem, formatTime(), VideoPlayer() (+20 more)

### Community 67 - "$discipline.$specialty.index.tsx"
Cohesion: 0.11
Nodes (22): UI_TYPE_REGISTRY, UITypeCode, UITypeDefinition, projects, isContentReady(), browserSnapshot(), FLAT_FIELDS, getDeletedVaultPageKeys() (+14 more)

### Community 69 - "ui-types/index.ts"
Cohesion: 0.48
Nodes (6): GalleryMediaItem, HorizontalLightbox(), HorizontalMediaTile(), itemsAlt(), UI02_HorizontalScroll(), UI02_HorizontalScrollProps

### Community 70 - "FlowViewport"
Cohesion: 0.33
Nodes (7): FlowViewport(), fit(), onWheel(), zoom(), zoomFromCenter(), initialView, zoomLimit()

### Community 73 - "eslint.config.js"
Cohesion: 0.08
Nodes (27): devDependencies, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0 (+19 more)

### Community 79 - "__root.tsx"
Cohesion: 0.11
Nodes (20): @tanstack/react-router, CoverTile(), CoverTileProps, LanguageSwitch(), HiddenPageNoticeProps, EqualCardItem, UI03_EqualCardsGrid(), UI03_EqualCardsGridProps (+12 more)

### Community 80 - "DedicatedPhotoView.tsx"
Cohesion: 0.13
Nodes (31): dedicatedMediaPageClass, dedicatedMediaSidebarClass, dedicatedMediaSplitClass, dedicatedMediaStageClass, dedicatedMediaTitleClass, DedicatedPhotoView(), MediaUsageLink(), NotFoundPage() (+23 more)

### Community 84 - "storage.server.ts"
Cohesion: 0.43
Nodes (4): uploadMedia(), requireVaultAdmin(), Route, Route

### Community 86 - "vault-store.ts"
Cohesion: 0.16
Nodes (29): applyGalleryOrder(), galleryKey(), extFromMediaSrc(), resolveMediaTitle(), getPublishedArray(), notifyStudioStoreUpdated(), addDeletedKeys(), buildDynamicMediaCode() (+21 more)

### Community 88 - "vite.config.ts"
Cohesion: 0.11
Nodes (13): nitro@3.0.260603-beta, vite@^8.0.16, @vitejs/plugin-react@^5.2.0, nitro, vite, @vitejs/plugin-react, EXTS, files (+5 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `__root.tsx` to `vault.site-content.tsx`, `dedicated-photo.ts`, `project-management-export.server.ts`, `seo.ts`, `ProjectManagementWorkspace.tsx`, `routeTree.gen.ts`, `about.tsx`, `package.json`, `delivery-store.server.ts`, `project-management-telegram.server.ts`, `project-management-model.ts`, `lucide-react`, `DisciplinesMarquee.tsx`, `@tanstack/react-router`, `InvoiceManager.tsx`, `published-store.ts`, `start.ts`, `cn`, `vault.assets-delivery.tsx`, `react`, `brand-discovery.tsx`, `vault.media.tsx`, `studioDatabase`, `ProjectManagementInputError`, `api.contact.ts`, `$discipline.$specialty.index.tsx`, `ui-types/index.ts`, `DedicatedPhotoView.tsx`, `storage.server.ts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `projects.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.006688963210702341 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `vault.site-content.tsx`, `dedicated-photo.ts`, `seo.ts`, `ProjectManagementWorkspace.tsx`, `about.tsx`, `package.json`, `project-management-model.ts`, `lucide-react`, `DisciplinesMarquee.tsx`, `InvoiceManager.tsx`, `published-store.ts`, `cn`, `vault.assets-delivery.tsx`, `brand-discovery.tsx`, `vault.media.tsx`, `BinaryBannerCanvas.tsx`, `local-media-db.ts`, `$discipline.$specialty.index.tsx`, `ui-types/index.ts`, `FlowViewport`, `__root.tsx`, `DedicatedPhotoView.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `20261208000100_studio.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Why does `localizedText()` connect `$discipline.$specialty.$project.index.tsx` to `local-media-db.ts`, `site-content.ts`, `dedicated-photo.ts`, `$discipline.$specialty.index.tsx`, `seo.ts`, `about.tsx`, `AboutPage`, `start.ts`, `__root.tsx`, `DedicatedPhotoView.tsx`, `react`, `vault.media.tsx`, `lucide-react`, `DisciplinesMarquee.tsx`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `project-management-export.server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `seo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12701612903225806 - nodes in this community are weakly interconnected._