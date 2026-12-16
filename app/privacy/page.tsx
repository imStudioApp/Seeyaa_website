import type { Metadata } from "next";
import { InfoPage } from "../_components/InfoPage";

export const metadata: Metadata = {
  title: "Privacy Policy — Seeyaa",
  description: "How Seeyaa handles information in the app and on this website.",
};

export default function PrivacyPage() {
  return <InfoPage
    eyebrow="Privacy"
    title="Privacy Policy"
    intro="This policy explains how Seeyaa handles information in its iPhone app and on this website. Seeyaa does not require you to create a Seeyaa account."
    note="Last updated: December 16, 2026"
    sections={[
      {
        title: "Cards and your journal",
        content: <>
          <p>Seeyaa downloads its card catalog from Apple’s CloudKit public database. The app stores the catalog, your daily card queue, selections and journal locally on your device. The app and its widget share this local data so they can show the same progress.</p>
          <p>When iCloud is available and the app has confirmed your iCloud account, Seeyaa can synchronize journal observations through your private CloudKit database across devices using the same iCloud account. An observation includes a card identifier, its UTC day, the first recorded time and a copy of the card’s translated titles. Your card queue and current selection remain local. Synchronization depends on network and iCloud availability and is not guaranteed for every action. Apple processes CloudKit data under its own <a href="https://www.apple.com/legal/privacy/">Privacy Policy</a>.</p>
        </>,
      },
      {
        title: "Analytics and crash reports",
        content: <>
          <p>Release versions of Seeyaa use Google Analytics for Firebase to understand app usage. Events include app launches and sessions, onboarding progress, notification permission status, opening a notification, recording an observation, skipping a card and opening journal views. Product events include the app version and build. Journal content, card and notification text, and device tokens are not included in the app’s analytics events. Firebase may also process installation identifiers and device and operating system information. These events should not be considered anonymous.</p>
          <p>Seeyaa uses Firebase Crashlytics to diagnose crashes. Crash reports can include technical diagnostic information about the app and device; analytics events may provide context about actions leading up to a crash. A report may be sent on the next launch when a network connection is available.</p>
          <p>Analytics storage is enabled; advertising storage, advertising user data and advertising personalization are disabled in the integration. Google processes information on its infrastructure, which may be outside your country. See <a href="https://firebase.google.com/support/privacy">Privacy and Security in Firebase</a> and <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a>.</p>
        </>,
      },
      {
        title: "Notifications",
        content: <p>If you allow notifications, Apple Push Notification service and Firebase Cloud Messaging help deliver them. The services use device registration tokens, and Seeyaa subscribes the installation to a messaging topic corresponding to the app’s preferred language. You can change notification permission in iOS Settings. Opening a notification is recorded in analytics; Firebase may also receive the notification payload for its notification reporting.</p>,
      },
      {
        title: "Time service",
        content: <p>To determine the current UTC day, Seeyaa may request the current time from TimeAPI. As with other internet requests, the service may receive your IP address and technical connection information. If the service is unavailable, the app uses a previously saved time reference or device time when appropriate. See <a href="https://timeapi.io/">TimeAPI</a> for information about the service.</p>,
      },
      {
        title: "Support and website",
        content: <>
          <p>If you email us, we receive your email address and any information you choose to include. We use it to respond and handle your request. Email providers process the message as part of their services.</p>
          <p>This website is hosted by GitHub Pages. GitHub may collect connection information, including IP addresses, for security and operation. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a>.</p>
        </>,
      },
      {
        title: "Storage, deletion and requests",
        content: <>
          <p>Local app data is stored on your device. Removing the app removes its local data, subject to iOS behavior and any backups. Removing the app does not necessarily remove observations already stored in iCloud, analytics or crash reports already received by Google, or support emails. You can manage iCloud data through Apple’s settings where available. Contact us for questions or a request to access or delete information; we may need additional information to identify the relevant records, and some data may not be readily linked to you.</p>
          <p>Analytics and diagnostic data are retained according to the settings and policies applicable to the services we use. We keep support correspondence as needed to respond and handle the request.</p>
        </>,
      },
      {
        title: "Children",
        content: <p>Seeyaa’s App Store age rating is 4+. Apple’s rating describes content suitability and may vary by region; it is not a privacy consent rule. If you believe a child has provided personal information to us, please contact us so we can review the request.</p>,
      },
      {
        title: "Changes and contact",
        content: <p>We may update this policy when the app or website changes. We will post the revised policy on this page with an updated date. For privacy questions or requests, email <a href="mailto:im.studio.app@gmail.com">im.studio.app@gmail.com</a>.</p>,
      },
    ]}
  />;
}
