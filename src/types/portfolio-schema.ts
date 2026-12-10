// Siavash Akbari Studio — Digital Asset Management (DAM), URL Taxonomy, Admin Schema & SEO/GA4 Specification Types

export type DisciplineSlug =
  | "fashion-photography"
  | "food-photography"
  | "portrait-photography"
  | "product-photography"
  | "visual-identity"
  | "book-covers"
  | "posters"
  | "videos"
  | "graphic-design";

export type DisciplineCode =
  | "FASH"
  | "FOOD"
  | "PORT"
  | "PROD"
  | "VIDN"
  | "BOOK"
  | "POST"
  | "VIDO"
  | "DSGN";

export interface CreditEntry {
  role: string;          // e.g., "Client", "Model", "Makeup Artist", "Publisher", "Author"
  name: string;          // e.g., "Atlasi", "Tarlan Eshtiagh", "Nozad Publications"
  url?: string;          // Optional external or internal link
}

export interface ProjectCaseStudy {
  id: string;                        // e.g., "proj_atlasi"
  projectCode: string;               // 3-char uppercase code: "ATL"
  title: string;                     // e.g., "Atlasi"
  titleFa?: string;
  slug: string;                      // e.g., "atlasi"
  discipline: DisciplineSlug;        // e.g., "fashion-photography"
  year: number | string;             // e.g., 2024
  clientName?: string;               // e.g., "Atlasi"
  clientIndustry?: string;           // e.g., "Contemporary Fashion & Hand-Woven Textiles"
  shortSummary?: string;             // 1-2 sentence hook used in cards and meta description
  editorialStory?: string;           // Rich description for Case Study page
  defaultSubDisciplines: string[];   // Inherited by child assets unless overridden
  defaultCredits: CreditEntry[];     // Inherited by child assets unless overridden
  featured: boolean;
  sortOrder: number;
}

export interface VisualAsset {
  // 1. Identity & Routing
  id: string;                        // UUID or immutable key
  assetCode: string;                 // Standardized formula: "SA-FASH-ATL-01"
  discipline: DisciplineSlug;        // "fashion-photography"
  disciplineCode: DisciplineCode;    // "FASH"
  projectId: string;                 // Foreign key -> ProjectCaseStudy.id ("proj_atlasi")
  projectCode: string;               // "ATL"
  sequenceNumber: number;            // 1 -> formatted as "01"
  seoSlug: string;                   // Auto-generated or custom: "atlasi-editorial-01"
  canonicalPath: string;             // "/fashion-photography/atlasi-editorial-01"
  legacyCodePath: string;            // "/fashion-photography/SA-FASH-ATL-01"

  // 2. Display & Categorization
  title: string;                     // Display title: "Atlasi — 01" or custom title
  subDisciplines: string[];          // Array of specialties: ["Editorial", "Textiles & Fabric"]
  year: number | string;             // 2024
  datePublished?: string;            // ISO 8601 "2024-05-14"

  // 3. Credits (Inherits from Project + Asset-level overrides)
  inheritProjectCredits: boolean;    // If true, merges project defaultCredits with asset credits
  credits: CreditEntry[];            // Structured array of { role, name, url }

  // 4. Media & Technical Metadata
  mediaType: "image" | "video";
  srcUrl: string;                    // WebP/AVIF or MP4 URL
  thumbnailUrl?: string;
  width?: number;
  height?: number;
  aspectRatio?: "portrait" | "landscape" | "square" | "cinematic";
  dominantColorHex?: string;

  // 5. SEO & Accessibility (Auto-computed with Manual Override toggle)
  altText: string;                   // Auto-generated rich alt text
  metaTitle: string;                 // "<Title> — <SubDiscipline> | Siavash Akbari"
  metaDescription: string;           // 150-160 char rich description
  keywords: string[];                // ["Atlasi", "Fashion Photography", "Editorial", "Siavash Akbari"]

  // 6. Status & Ordering
  status: "published" | "draft" | "archived";
  featuredInDiscipline: boolean;
  sortOrder: number;
  updatedAt: string;
}
