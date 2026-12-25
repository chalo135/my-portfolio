/** A JSON-LD script tag for search engines. */
export default function JsonLd({ graph }: { graph: object[] }) {
  // "<" is escaped so no string in the copy can close the script tag.
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
