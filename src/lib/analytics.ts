// Analytics & GA4 Tracking Helper for Siavash Akbari Studio
import type { ProjectCaseStudy } from "@/types/portfolio-schema";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Tracks individual visual asset views in GA4 with custom dimensions.
 */
export const trackPortfolioAssetView = (
  asset: {
    assetCode: string;
    title: string;
    projectTitle: string;
    disciplineLabel: string;
    subDiscipline: string;
    year: string;
    client: string;
  },
  project?: ProjectCaseStudy,
) => {
  if (typeof window === "undefined" || !window.gtag) return;

  const clientCredit = asset.client || project?.clientName || "Independent / Studio";

  window.gtag("event", "view_portfolio_asset", {
    content_group: asset.disciplineLabel,
    asset_code: asset.assetCode,
    asset_title: asset.title,
    project_name: project?.title || asset.projectTitle,
    sub_discipline: asset.subDiscipline,
    client_name: clientCredit,
    asset_year: String(asset.year),
    media_type: "image",
  });
};

/**
 * Tracks credit clicks to evaluate engagement with collaborators / talent.
 */
export const trackCreditClick = (role: string, personName: string, assetCode: string) => {
  if (typeof window === "undefined" || !window.gtag) return;

  window.gtag("event", "click_asset_credit", {
    credit_role: role,
    credit_name: personName,
    asset_code: assetCode,
  });
};

/**
 * Tracks inquiries or commission actions launched from an asset.
 */
export const trackCommissionInquiryFromAsset = (assetCode: string, discipline: string) => {
  if (typeof window === "undefined" || !window.gtag) return;

  window.gtag("event", "generate_lead_from_asset", {
    asset_code: assetCode,
    content_group: discipline,
  });
};
