import "./globals.css";
import localFont from "next/font/local";



const myFont = localFont({
  src: [
    {
      path: './fonts/Aeonik-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/Aeonik-RegularItalic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: './fonts/Aeonik-Medium.woff2',
      weight: '700',
      style: 'normal',
    }
  ],
})

const title = 'Daniel Oiteiro | Lead Product Designer in Brazil';
const description = 'Remote product designer since 2019 and former Product Design Lead at PlayerData. Explore VoltPass, Atlas of Life, Que Brasil é Esse?, Rastro and despert.ai.';
const url = 'https://danieloitei.ro/';
export const metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'profile' },
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "url": "https://danieloitei.ro/",
  "name": "Daniel Oiteiro | Lead Product Designer in Brazil",
  "mainEntity": {
    "@type": "Person",
    "@id": "https://danieloitei.ro/#daniel",
    "name": "Daniel Oiteiro",
    "url": "https://danieloitei.ro/",
    "jobTitle": "Lead Product Designer",
    "homeLocation": {
      "@type": "Country",
      "name": "Brazil"
    },
    "sameAs": [
      "https://www.linkedin.com/in/danieloiteiro/",
      "https://github.com/DanielOuteiro",
      "https://dribbble.com/DanielOiteiro",
      "https://apps.apple.com/pt/developer/daniel-oiteiro/id1808671117"
    ]
  },
  "hasPart": [
    {
      "@type": "CreativeWork",
      "name": "VoltPass",
      "url": "https://voltpass.pt/",
      "creator": {
        "@id": "https://danieloitei.ro/#daniel"
      }
    },
    {
      "@type": "CreativeWork",
      "name": "Atlas of Life",
      "url": "https://atlasoflife.app/",
      "creator": {
        "@id": "https://danieloitei.ro/#daniel"
      }
    },
    {
      "@type": "CreativeWork",
      "name": "Que Brasil é Esse?",
      "url": "https://danieloitei.ro/#eleicoes",
      "creator": {
        "@id": "https://danieloitei.ro/#daniel"
      }
    },
    {
      "@type": "CreativeWork",
      "name": "Rastro",
      "url": "https://rastro.design/",
      "creator": {
        "@id": "https://danieloitei.ro/#daniel"
      }
    },
    {
      "@type": "CreativeWork",
      "name": "despert.ai",
      "url": "https://despert.ai/",
      "creator": {
        "@id": "https://danieloitei.ro/#daniel"
      }
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={myFont.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
        {children}
      </body>
   </html>
  );
}
