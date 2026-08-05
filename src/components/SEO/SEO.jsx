import { Helmet } from "react-helmet-async";

export default function SEO() {
  return (
    <Helmet>
      <title>POLYFORGE — Laser Cutting & CNC Plywood</title>

      <meta
        name="description"
        content="
Laser cutting and CNC routing of plywood.
Custom wooden products and parts.
"
      />

      <meta
        property="og:title"
        content="
POLYFORGE — CNC & Laser Cutting
"
      />

      <meta
        property="og:description"
        content="
Premium plywood manufacturing services.
"
      />

      <meta property="og:type" content="website" />
    </Helmet>
  );
}
