export interface JsonLdProps {
  /** One schema.org object or several (rendered as separate scripts). */
  data: Record<string, unknown> | Record<string, unknown>[];
}

/** Renders schema.org structured data as application/ld+json. */
export function JsonLd({ data }: JsonLdProps) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Escape "<" so content can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
