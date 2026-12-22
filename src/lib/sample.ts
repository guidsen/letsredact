// Made-up documents for the sample page, in every language. Every person,
// company and number in them is fictional. The IBAN is the well-known
// documentation example.

import type { Language } from "../i18n";

export const SAMPLE_IDS = ["letter", "resume", "invoice"] as const;
export type SampleId = (typeof SAMPLE_IDS)[number];

interface Sample {
  /** Shown on the tab and in the sample picker. */
  name: string;
  text: string;
}

/** The sample named in the page address (`/sample/?doc=resume`), or the letter. */
export function sampleFromAddress(search: string): SampleId {
  const wanted = new URLSearchParams(search).get("doc");
  return SAMPLE_IDS.find((id) => id === wanted) ?? "letter";
}

export const SAMPLES: Record<SampleId, Record<Language, Sample>> = {
  letter: {
    en: {
      name: "Cover letter",
      text: `Subject: Application for Senior Data Analyst

Dear hiring team,

My name is Sanne de Vries and I am applying for the Senior Data Analyst role at Northwind Analytics. I live at Keizersgracht 214, 1016 DZ Amsterdam, and you can reach me at sanne.devries@example.nl or +31 6 12345678.

For the past four years I worked at Brightside Logistics, where my manager was Pieter Jansen (pieter.jansen@example.com). He is happy to act as a reference.

For the relocation allowance, my bank account is NL91 ABNA 0417 1643 00. My portfolio is at https://sanne-portfolio.example.com.

I am available from 1 March and currently live with my partner Tom Bakker in Amsterdam.

Kind regards,
Sanne de Vries
`,
    },
    nl: {
      name: "Sollicitatiebrief",
      text: `Onderwerp: Sollicitatie Senior Data-analist

Beste selectiecommissie,

Mijn naam is Sanne de Vries en ik solliciteer naar de functie van Senior Data-analist bij Northwind Analytics. Ik woon op Keizersgracht 214, 1016 DZ Amsterdam, en ben bereikbaar via sanne.devries@example.nl of +31 6 12345678.

De afgelopen vier jaar werkte ik bij Brightside Logistics, waar Pieter Jansen (pieter.jansen@example.com) mijn leidinggevende was. Hij is graag bereid om als referentie op te treden.

Voor de verhuisvergoeding is mijn rekeningnummer NL91 ABNA 0417 1643 00. Mijn portfolio staat op https://sanne-portfolio.example.com.

Ik ben per 1 maart beschikbaar en woon momenteel samen met mijn partner Tom Bakker in Amsterdam.

Met vriendelijke groet,
Sanne de Vries
`,
    },
  },

  resume: {
    en: {
      name: "Résumé",
      text: `CURRICULUM VITAE

Lotte van den Berg
Born 14 May 1991 in Utrecht
Oudegracht 87, 3511 AD Utrecht
lotte.vandenberg@example.nl | +31 6 23456789
https://lotte-vandenberg.example.com

PROFILE
Product manager with nine years of experience in logistics software.

EXPERIENCE
2020 to now: Senior Product Manager, Harbourline Software, Rotterdam
Reported to Daan Visser (daan.visser@example.com). Led a team of twelve and launched the route planner used by 300 carriers.

2015 to 2020: Product Owner, Cargoline Systems, Utrecht
Worked with Emma de Boer on the customer portal.

EDUCATION
2009 to 2014: MSc Business Informatics, Utrecht University

REFERENCES
Daan Visser, +31 10 234 5678
Emma de Boer, emma.deboer@example.org
`,
    },
    nl: {
      name: "Cv",
      text: `CURRICULUM VITAE

Lotte van den Berg
Geboren op 14 mei 1991 in Utrecht
Oudegracht 87, 3511 AD Utrecht
lotte.vandenberg@example.nl | +31 6 23456789
https://lotte-vandenberg.example.com

PROFIEL
Productmanager met negen jaar ervaring in logistieke software.

WERKERVARING
2020 tot nu: Senior Productmanager, Harbourline Software, Rotterdam
Rapporteerde aan Daan Visser (daan.visser@example.com). Leidde een team van twaalf mensen en lanceerde de routeplanner die 300 vervoerders gebruiken.

2015 tot 2020: Product Owner, Cargoline Systems, Utrecht
Werkte met Emma de Boer aan het klantportaal.

OPLEIDING
2009 tot 2014: MSc Informatiekunde, Universiteit Utrecht

REFERENTIES
Daan Visser, +31 10 234 5678
Emma de Boer, emma.deboer@example.org
`,
    },
  },

  invoice: {
    en: {
      name: "Invoice",
      text: `INVOICE NO. 147

From:
Studio Mees Hendriks
Mees Hendriks
Witte de Withstraat 52, 3012 BR Rotterdam
mees@studiohendriks.example.com | +31 6 34567890
IBAN: NL91 ABNA 0417 1643 00

To:
Fenna Smit
Brightside Logistics
Stationsplein 9, 5611 AC Eindhoven
fenna.smit@example.com

Invoice date: 3 February 2026
Due date: 5 March 2026

Brand identity design, 24 hours at 95.00: 2,280.00
Website illustrations, 10 hours at 95.00: 950.00

Subtotal: 3,230.00
VAT 21%: 678.30
Total: EUR 3,908.30

Please transfer the total to NL91 ABNA 0417 1643 00 in the name of M. Hendriks, quoting invoice no. 147. Questions? Call Mees on +31 6 34567890.
`,
    },
    nl: {
      name: "Factuur",
      text: `FACTUUR NR. 147

Van:
Studio Mees Hendriks
Mees Hendriks
Witte de Withstraat 52, 3012 BR Rotterdam
mees@studiohendriks.example.com | +31 6 34567890
IBAN: NL91 ABNA 0417 1643 00

Aan:
Fenna Smit
Brightside Logistics
Stationsplein 9, 5611 AC Eindhoven
fenna.smit@example.com

Factuurdatum: 3 februari 2026
Vervaldatum: 5 maart 2026

Ontwerp huisstijl, 24 uur à 95,00: 2.280,00
Illustraties website, 10 uur à 95,00: 950,00

Subtotaal: 3.230,00
Btw 21%: 678,30
Totaal: EUR 3.908,30

Maak het totaalbedrag over naar NL91 ABNA 0417 1643 00 ten name van M. Hendriks, onder vermelding van factuurnummer 147. Vragen? Bel Mees op +31 6 34567890.
`,
    },
  },
};
