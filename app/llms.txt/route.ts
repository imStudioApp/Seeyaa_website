import { GUIDE_PATH, SITE_DESCRIPTION, SITE_ROOT } from "../site";

export const dynamic = "force-static";

export function GET() {
  return new Response(`# Seeyaa

> ${SITE_DESCRIPTION}

- [App preview](${SITE_ROOT.href})
- [A noticing walk](${new URL(`${GUIDE_PATH.slice(1)}/`, SITE_ROOT).href})
- [Support](${new URL("support/", SITE_ROOT).href})
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
