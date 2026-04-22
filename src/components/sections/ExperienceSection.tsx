import siteData from "@/config/siteData";
import ExperienceV1 from "./experience/ExperienceV1";
import ExperienceV2 from "./experience/ExperienceV2";
import ExperienceV3 from "./experience/ExperienceV3";
import ExperienceV4 from "./experience/ExperienceV4";
import ExperienceV5 from "./experience/ExperienceV5";
import ExperienceV6 from "./experience/ExperienceV6";

export default function ExperienceSection() {
  const { layout } = siteData;
  if (layout.experience === "v2") return <ExperienceV2 />;
  if (layout.experience === "v3") return <ExperienceV3 />;
  if (layout.experience === "v4") return <ExperienceV4 />;
  if (layout.experience === "v5") return <ExperienceV5 />;
  if (layout.experience === "v6") return <ExperienceV6 />;
  return <ExperienceV1 />;
}
