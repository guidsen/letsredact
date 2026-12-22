// Made-up letters for the "Try a sample" button, one per language. Every person
// and number in them is fictional. The IBAN is the well-known documentation example.

import type { Language } from "../i18n";

export const SAMPLE_DOCUMENTS: Record<Language, string> = {
  en: `Subject: Application for Senior Data Analyst

Dear hiring team,

My name is Sanne de Vries and I am applying for the Senior Data Analyst role at Northwind Analytics. I live at Keizersgracht 214, 1016 DZ Amsterdam, and you can reach me at sanne.devries@example.nl or +31 6 12345678.

For the past four years I worked at Brightside Logistics, where my manager was Pieter Jansen (pieter.jansen@example.com). He is happy to act as a reference.

For the relocation allowance, my bank account is NL91 ABNA 0417 1643 00. My portfolio is at https://sanne-portfolio.example.com.

I am available from 1 March and currently live with my partner Tom Bakker in Amsterdam.

Kind regards,
Sanne de Vries
`,
  nl: `Onderwerp: Sollicitatie Senior Data-analist

Beste selectiecommissie,

Mijn naam is Sanne de Vries en ik solliciteer naar de functie van Senior Data-analist bij Northwind Analytics. Ik woon op Keizersgracht 214, 1016 DZ Amsterdam, en ben bereikbaar via sanne.devries@example.nl of +31 6 12345678.

De afgelopen vier jaar werkte ik bij Brightside Logistics, waar Pieter Jansen (pieter.jansen@example.com) mijn leidinggevende was. Hij is graag bereid om als referentie op te treden.

Voor de verhuisvergoeding is mijn rekeningnummer NL91 ABNA 0417 1643 00. Mijn portfolio staat op https://sanne-portfolio.example.com.

Ik ben per 1 maart beschikbaar en woon momenteel samen met mijn partner Tom Bakker in Amsterdam.

Met vriendelijke groet,
Sanne de Vries
`,
};
