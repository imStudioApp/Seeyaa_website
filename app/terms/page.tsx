import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../_components/InfoPage";

export const metadata: Metadata = {
  title: "Terms of Use — Seeyaa",
  description: "Terms for using the Seeyaa iPhone app.",
};

export default function TermsPage() {
  return <InfoPage
    eyebrow="Terms"
    title="Terms of Use"
    intro="Please read these terms before using Seeyaa. By using the app, you agree to these terms."
    note="Last updated: December 16, 2026"
    sections={[
      {
        title: "About Seeyaa",
        content: <p>Seeyaa is an iPhone app that presents cards for things to notice and lets you record observations in a journal. The app is currently free to use, requires no Seeyaa account and has no subscription. Seeyaa is distributed through Apple’s App Store and requires iOS 18 or later.</p>,
      },
      {
        title: "Age rating",
        content: <p>Seeyaa currently has a 4+ App Store age rating. Apple’s rating describes content suitability and may vary by region. It does not replace age or consent requirements under applicable law. If you are a minor, your parent or legal guardian should review these terms and agree on your behalf where required by law.</p>,
      },
      {
        title: "Cards, journal and iCloud",
        content: <p>Cards and progress are stored on your device and may be available through the app’s widget. If iCloud is available, Seeyaa can synchronize journal observations through your private iCloud database. Synchronization and catalog updates depend on the relevant services and network connection; they may be delayed or unavailable. Removing the app can remove local progress, and removing it does not necessarily delete information already stored in iCloud.</p>,
      },
      {
        title: "Your use of the app",
        content: <p>Use Seeyaa in accordance with these terms and the laws that apply to you. You can stop using the app at any time by removing it from your device. Apple’s terms also apply to your download and use of apps from the App Store.</p>,
      },
      {
        title: "Availability",
        content: <p>We may update or change the app and its content. We do not promise that Seeyaa, its content, notifications or synchronization will always be available, uninterrupted or compatible with every device. Features that depend on third-party services are also subject to those services’ availability.</p>,
      },
      {
        title: "Disclaimer and liability",
        content: <p>To the maximum extent permitted by applicable law, Seeyaa is provided “as is” and we are not liable for indirect or consequential loss arising from use of the app. Nothing in these terms limits liability or consumer rights that cannot be excluded under applicable law.</p>,
      },
      {
        title: "Privacy",
        content: <p>Our <Link href="/privacy">Privacy Policy</Link> explains how the app and website handle information.</p>,
      },
      {
        title: "Governing law",
        content: <p>These terms are governed by the laws of Belarus, without limiting any mandatory consumer protections that apply where you live.</p>,
      },
      {
        title: "Changes and contact",
        content: <>
          <p>We may update these terms by posting a revised version on this page. The updated date above shows when the current version was posted.</p>
          <p>Questions about these terms? Email <a href="mailto:im.studio.app@gmail.com">im.studio.app@gmail.com</a>.</p>
        </>,
      },
    ]}
  />;
}
