import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../_components/InfoPage";
import { CONTACT_EMAIL } from "../site";

export const metadata: Metadata = { title: "Support", description: "Help with the Seeyaa preview and iPhone app." };

export default function SupportPage() {
  return <InfoPage label="Support" title="How can we help?" intro="Get help with the Seeyaa preview or share feedback about the app." sections={[
    { title: "Watching the preview", content: <p><Link href="/#preview">Open the preview</Link> and use the video controls to replay the onboarding. The animation is silent.</p> },
    { title: "Reporting an issue", content: <p>Email <a href={`mailto:${CONTACT_EMAIL}?subject=Seeyaa%20support`}>{CONTACT_EMAIL}</a>. Include your iPhone model, iOS version, and what you were trying to do.</p> },
  ]} />;
}
