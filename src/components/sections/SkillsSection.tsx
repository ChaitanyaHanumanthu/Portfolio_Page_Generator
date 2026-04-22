import siteData from "@/config/siteData";
import SkillsV1 from "./skills/SkillsV1";
import SkillsV2 from "./skills/SkillsV2";
import SkillsV3 from "./skills/SkillsV3";
import SkillsV4 from "./skills/SkillsV4";
import SkillsV5 from "./skills/SkillsV5";
import SkillsV6 from "./skills/SkillsV6";

export default function SkillsSection() {
  const { layout } = siteData;
  if (layout.skills === "v2") return <SkillsV2 />;
  if (layout.skills === "v3") return <SkillsV3 />;
  if (layout.skills === "v4") return <SkillsV4 />;
  if (layout.skills === "v5") return <SkillsV5 />;
  if (layout.skills === "v6") return <SkillsV6 />;
  return <SkillsV1 />;
}
