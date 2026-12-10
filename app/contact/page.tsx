import type { Metadata } from "next";
import { InfoPage } from "../_components/InfoPage";
import { CONTACT_EMAIL } from "../site";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with the studio behind Seeyaa." };

export default function ContactPage() {
  return <InfoPage label="Contact" title="Say hello." intro="Write to the studio with questions, feedback, or a detail you’d love to see as a challenge." sections={[
    { title: "Email the studio", content: <p><a href={`mailto:${CONTACT_EMAIL}?subject=Seeyaa%20website`}>{CONTACT_EMAIL}</a></p> },
  ]} />;
}
