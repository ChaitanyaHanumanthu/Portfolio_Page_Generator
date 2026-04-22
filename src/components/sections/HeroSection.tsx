import siteData from "@/config/siteData";
import HeroV1 from "./hero/HeroV1";
import HeroV2 from "./hero/HeroV2";
import HeroV3 from "./hero/HeroV3";
import HeroV4 from "./hero/HeroV4";
import HeroV5 from "./hero/HeroV5";
import HeroV6 from "./hero/HeroV6";

export default function HeroSection() {
  const { layout } = siteData;
  if (layout.hero === "v2") return <HeroV2 />;
  if (layout.hero === "v3") return <HeroV3 />;
  if (layout.hero === "v4") return <HeroV4 />;
  if (layout.hero === "v5") return <HeroV5 />;
  if (layout.hero === "v6") return <HeroV6 />;
  return <HeroV1 />;
}
