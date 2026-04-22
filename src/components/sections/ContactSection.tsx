import siteData from "@/config/siteData";
import ContactV1 from "./contact/ContactV1";
import ContactV2 from "./contact/ContactV2";
import ContactV3 from "./contact/ContactV3";
import ContactV4 from "./contact/ContactV4";
import ContactV5 from "./contact/ContactV5";
import ContactV6 from "./contact/ContactV6";

export default function ContactSection() {
  const { layout } = siteData;
  if (layout.contact === "v2") return <ContactV2 />;
  if (layout.contact === "v3") return <ContactV3 />;
  if (layout.contact === "v4") return <ContactV4 />;
  if (layout.contact === "v5") return <ContactV5 />;
  if (layout.contact === "v6") return <ContactV6 />;
  return <ContactV1 />;
}
