import StructuredData from "./StructuredData";

interface DownloadableTemplateSchemaProps {
  name: string;
  description: string;
  path: string;
  format: string;
  isUS?: boolean;
}

export default function DownloadableTemplateSchema({
  name,
  description,
  path,
  format,
  isUS,
}: DownloadableTemplateSchemaProps) {
  return (
    <StructuredData
      type="document"
      data={{
        "@context": "https://schema.org",
        "@type": "DigitalDocument",
        name,
        description,
        url: `https://rosterlab.com${path}`,
        encodingFormat: format,
        isAccessibleForFree: true,
        inLanguage: isUS ? "en-US" : "en",
        publisher: { "@type": "Organization", name: "RosterLab" },
      }}
    />
  );
}
