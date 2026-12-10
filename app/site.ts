export const SITE_NAME = "Seeyaa";
export const SITE_DESCRIPTION = "An iPhone app for noticing more. Find little things on your everyday walks and revisit what caught your eye.";
export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://seeyaa.scott-mccall-5321.chatgpt.site");
export const SITE_ROOT = new URL(SITE_URL.href.endsWith("/") ? SITE_URL.href : `${SITE_URL.href}/`);
export const ASSET_ROOT = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets`;
export const CONTACT_EMAIL = "im.studio.app@gmail.com";
export const GUIDE_PATH = "/guides/a-noticing-walk";

export const infoLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
];
