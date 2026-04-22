import siteData from "@/config/siteData";
import EducationV1 from "./education/EducationV1";
import EducationV2 from "./education/EducationV2";
import EducationV3 from "./education/EducationV3";
import EducationV4 from "./education/EducationV4";
import EducationV5 from "./education/EducationV5";
import EducationV6 from "./education/EducationV6";

export default function EducationSection() {
  const { layout } = siteData;
  if (layout.education === "v2") return <EducationV2 />;
  if (layout.education === "v3") return <EducationV3 />;
  if (layout.education === "v4") return <EducationV4 />;
  if (layout.education === "v5") return <EducationV5 />;
  if (layout.education === "v6") return <EducationV6 />;
  return <EducationV1 />;
}
