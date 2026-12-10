import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../_components/InfoPage";

export const metadata: Metadata = { title: "Website terms", description: "Terms for the Seeyaa product website." };

export default function TermsPage() {
  return <InfoPage label="Website terms" title="About this preview." intro="This website introduces Seeyaa for iPhone and shows examples of its onboarding and journal." sections={[
    { title: "Product preview", content: <p>The illustrations and sample entries demonstrate the app. Features shown here may change as Seeyaa develops.</p> },
    { title: "Questions about the site", content: <p>Use the <Link href="/contact">contact page</Link> to reach the studio.</p> },
  ]} />;
}
