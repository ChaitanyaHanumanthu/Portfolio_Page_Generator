import siteData from "@/config/siteData";
import ProjectsV1 from "./projects/ProjectsV1";
import ProjectsV2 from "./projects/ProjectsV2";
import ProjectsV3 from "./projects/ProjectsV3";
import ProjectsV4 from "./projects/ProjectsV4";
import ProjectsV5 from "./projects/ProjectsV5";
import ProjectsV6 from "./projects/ProjectsV6";

export default function ProjectsSection() {
  const { layout } = siteData;
  if (layout.projects === "v2") return <ProjectsV2 />;
  if (layout.projects === "v3") return <ProjectsV3 />;
  if (layout.projects === "v4") return <ProjectsV4 />;
  if (layout.projects === "v5") return <ProjectsV5 />;
  if (layout.projects === "v6") return <ProjectsV6 />;
  return <ProjectsV1 />;
}
