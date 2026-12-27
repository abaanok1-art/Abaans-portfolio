const siteUrl = "https://abaans-portfolio.vercel.app";
const personName = "Abaan Mubeen";
const personSchema = {
  "@type": "Person",
  name: personName,
  url: siteUrl,
  jobTitle: "Full Stack MERN and React Developer",
  description:
    "Full Stack Web Developer based in Pakistan, building React interfaces and MERN stack web applications for clients worldwide.",
  email: "abaanok1@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressCountry: "PK",
  },
  knowsAbout: [
    "React",
    "MERN stack",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Next.js",
    "Responsive web design",
  ],
};

export default function Seo({ title, description, path, isHome = false }) {
  const canonicalUrl = `${siteUrl}${path}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: `${personName} | Web Developer Portfolio`,
        url: siteUrl,
      },
      {
        "@type": "WebPage",
        name: title,
        description,
        url: canonicalUrl,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
        ...(isHome && { mainEntity: { "@id": `${siteUrl}/#person` } }),
      },
      {
        ...personSchema,
        "@id": `${siteUrl}/#person`,
      },
    ],
  };

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={`${personName} Portfolio`} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="en_US" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </>
  );
}
