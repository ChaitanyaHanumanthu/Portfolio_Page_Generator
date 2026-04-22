import siteData from "@/config/siteData";
import AboutV1 from "./about/AboutV1";
import AboutV2 from "./about/AboutV2";
import AboutV3 from "./about/AboutV3";
import AboutV4 from "./about/AboutV4";
import AboutV5 from "./about/AboutV5";
import AboutV6 from "./about/AboutV6";

export default function AboutSection() {
  const { layout } = siteData;
  if (layout.about === "v2") return <AboutV2 />;
  if (layout.about === "v3") return <AboutV3 />;
  if (layout.about === "v4") return <AboutV4 />;
  if (layout.about === "v5") return <AboutV5 />;
  if (layout.about === "v6") return <AboutV6 />;
  return <AboutV1 />;
}
