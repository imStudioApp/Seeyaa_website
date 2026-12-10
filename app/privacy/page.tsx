import type { Metadata } from "next";
import { InfoPage } from "../_components/InfoPage";
import { CONTACT_EMAIL } from "../site";

export const metadata: Metadata = { title: "Website privacy", description: "Privacy information for the Seeyaa product website." };

export default function PrivacyPage() {
  return <InfoPage label="Website privacy" title="Privacy on this site." intro="This page describes the Seeyaa product website." sections={[
    { title: "Browsing the site", content: <p>The website serves its pages, images, and onboarding video from the same host. The site code does not add analytics, advertising trackers, or a submission form. The hosting platform may process requests to serve the site and manage access.</p> },
    { title: "Emailing the studio", content: <p>If you contact us, we receive the email address and information you include in your message so we can respond. For privacy questions, email <a href={`mailto:${CONTACT_EMAIL}?subject=Seeyaa%20website%20privacy`}>{CONTACT_EMAIL}</a>.</p> },
  ]} />;
}
