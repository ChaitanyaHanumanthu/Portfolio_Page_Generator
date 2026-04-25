import siteData from "@/config/siteData";
import CertificationsV1 from "./certifications/CertificationsV1";
import CertificationsV2 from "./certifications/CertificationsV2";
import CertificationsV3 from "./certifications/CertificationsV3";
import CertificationsV4 from "./certifications/CertificationsV4";
import CertificationsV5 from "./certifications/CertificationsV5";
import CertificationsV6 from "./certifications/CertificationsV6";

export default function CertificationsSection() {
  const { layout } = siteData;
  if (layout.certifications === "v2") return <CertificationsV2 />;
  if (layout.certifications === "v3") return <CertificationsV3 />;
  if (layout.certifications === "v4") return <CertificationsV4 />;
  if (layout.certifications === "v5") return <CertificationsV5 />;
  if (layout.certifications === "v6") return <CertificationsV6 />;
  return <CertificationsV1 />;
}
