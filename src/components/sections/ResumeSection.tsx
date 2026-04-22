import siteData from "@/config/siteData";
import ResumeV1 from "./resume/ResumeV1";
import ResumeV2 from "./resume/ResumeV2";
import ResumeV3 from "./resume/ResumeV3";
import ResumeV4 from "./resume/ResumeV4";
import ResumeV5 from "./resume/ResumeV5";
import ResumeV6 from "./resume/ResumeV6";

export default function ResumeSection() {
  const { resume } = siteData.layout;
  
  if (resume === "v2") return <ResumeV2 />;
  if (resume === "v3") return <ResumeV3 />;
  if (resume === "v4") return <ResumeV4 />;
  if (resume === "v5") return <ResumeV5 />;
  if (resume === "v6") return <ResumeV6 />;
  
  return <ResumeV1 />;
}
