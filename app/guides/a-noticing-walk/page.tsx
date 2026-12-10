import type { Metadata } from "next";
import { InfoPage } from "../../_components/InfoPage";

export const metadata: Metadata = { title: "A noticing walk", description: "Try a short noticing walk with three prompts from Seeyaa." };

export default function WalkGuide() {
  return <InfoPage label="Walk guide" title="Look twice on your next walk." intro="Take your usual route and bring one small detail to look for. Try these three prompts from Seeyaa." sections={[
    { title: "A window with flowers", content: <p>Look at windowsills and balconies. Notice what someone chose to grow where the light comes in.</p> },
    { title: "A round streetlamp", content: <p>Glance up at a quiet corner or along a familiar street. Look for an old globe lamp or a newer round shade.</p> },
    { title: "An orange bicycle", content: <p>Keep an eye on bike racks and shopfronts. When you spot one, pause to notice the shade, where it’s parked, and the time of day.</p> },
  ]} />;
}
