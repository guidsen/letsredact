// Nederlands. Moet dezelfde vorm hebben als en.tsx.

import { model, site } from "../site";
import type { Messages } from "./en";
import { Code, Link } from "./parts";

export const nl: Messages = {
  meta: {
    title: `${site.name}: lak persoonsgegevens weg in je browser voordat je documenten met AI deelt`,
    privacyTitle: `Privacy: ${site.name}`,
    termsTitle: `Voorwaarden: ${site.name}`,
  },

  dateLocale: "nl-NL",

  header: {
    howItWorks: "Hoe het werkt",
    modelLoading: (percent) => `Model laden ${percent}%`,
    modelReady: "Model staat klaar op dit apparaat",
    modelError: "Model laden mislukt",
    language: "Taal",
  },

  hero: {
    eyebrow: "Gratis. Open source. Op jouw apparaat.",
    headlineStart: "Deel elk document met AI. ",
    headlineMarked: "Zonder de persoonsgegevens",
    headlineEnd: ".",
    lead: "Sleep een cv, contract of export hierheen. Een AI-model dat in je browser draait, vervangt namen, adressen, IBAN's en ID-nummers door plaatshouders. Klaar om in Claude te plakken.",
  },

  trust: [
    {
      title: "Er wordt niets geüpload",
      text: "Je bestand wordt geopend en verwerkt door je eigen browser. Er is geen server die het ontvangt.",
    },
    {
      title: "Geen account, geen tracking",
      text: "Geen aanmelding, geen analytics, geen cookies. Sluit het tabblad en je document is weg.",
    },
    {
      title: "De browser blokkeert lekken",
      text: "Een beveiligingsbeleid verbiedt deze pagina om gegevens naar andere servers te sturen. Controleer het zelf in het tabblad Netwerk.",
    },
    {
      title: "Open source",
      text: `Elke regel code is openbaar. Het model is ${model.name} van ${model.maker}, gemaakt om op je eigen apparaat te draaien.`,
    },
  ],

  dropzone: {
    add: "+ Document toevoegen",
    dropTitle: "Sleep een document naar deze pagina",
    tapTitle: "Tik om een document te kiezen",
    hint: "PDF, Word en tekstbestanden. Je kunt ook klikken om te bladeren, of tekst plakken.",
    noFile: "Geen bestand bij de hand?",
    trySample: "Probeer een voorbeeld",
    samples: "Voorbeelden",
    pastedName: "Geplakte tekst",
    overlay: "Laat maar los. Het blijft op dit apparaat.",
  },

  modelProgress: {
    error: "Het model kon niet worden geladen.",
    retry: "Opnieuw proberen",
    ready: "Het model staat op je apparaat. Je kunt beginnen.",
    downloading: "Model wordt naar je apparaat gedownload",
    once: "25 MB, eenmalig. Je kunt alvast een document neerzetten.",
  },

  workspace: {
    errorTitle: "Dat is niet gelukt",
    unknownError: "Er ging iets mis bij het lezen van dit document.",
    almostReady: "Bijna klaar",
    waiting: "Je document wacht op dit apparaat. Het weglakken begint zodra het model binnen is.",
    reading: "Bestand wordt gelezen",
    detecting: "Op zoek naar persoonsgegevens",
    onDevice: "Dit gebeurt op je apparaat. Er wordt niets geüpload.",
    reviewStrong: "Lees het door voordat je het deelt.",
    reviewRest:
      "Het model vindt de meeste persoonsgegevens, maar niet alles. Selecteer tekst die het heeft gemist om die weg te lakken, of klik op een balk om die waarde leesbaar te houden.",
    valuesRedacted: (count) => (count === 1 ? "waarde weggelakt" : "waarden weggelakt"),
    found: "Gevonden in dit document",
    nothingFound: "Niets gevonden. Selecteer tekst om die zelf weg te lakken.",
    redactGroup: (name) => `${name} weglakken`,
    closeTab: (name) => `${name} sluiten`,
  },

  share: {
    drag: "Sleep naar Claude",
    dragTitle: "Sleep dit naar een Claude-chat, een andere app of je bureaublad",
    download: "Downloaden",
    copy: "Kopiëren",
    copied: "Gekopieerd",
    copyOpen: "Kopieer en open Claude",
    copyOpenTitle: "Kopieert de gelakte tekst en opent Claude in een nieuw tabblad. Plak hem daar.",
    fileSuffix: "gelakt",
  },

  document: {
    redactSelection: "Selectie weglakken",
    redactAll: (count) => `Alle ${count} treffers weglakken`,
    addedByYou: "door jou toegevoegd",
    sure: (percent) => `${percent}% zeker`,
    keepTitle: (original, confidence) => `${original} (${confidence}). Klik om leesbaar te houden.`,
    redactTitle: (confidence) => `Klik om weg te lakken (${confidence}).`,
  },

  restore: {
    summary: "Antwoord terug? Zet de echte waarden er weer in",
    placeholder: "Plak hier het antwoord van de AI. Bijvoorbeeld: “[GIVEN_NAME_1] heeft vier jaar ervaring.”",
    empty: "Hier verschijnt het antwoord met de oorspronkelijke waarden.",
  },

  groups: {
    people: { name: "Namen", description: "Voor- en achternamen" },
    contact: { name: "Contactgegevens", description: "E-mail, telefoon, URL's, IP-adressen" },
    address: { name: "Adressen", description: "Straat, huisnummer, plaats, postcode" },
    financial: { name: "Financieel", description: "Kaartnummers, IBAN's, belasting- en btw-nummers" },
    ids: { name: "Identiteitsnummers", description: "BSN en andere nationale nummers, paspoorten, rijbewijzen" },
    org: { name: "Organisaties", description: "Bedrijfsnamen. Standaard uit: een bedrijf is geen persoon" },
    custom: { name: "Door jou toegevoegd", description: "Tekst die je zelf hebt geselecteerd en weggelakt" },
  },

  errors: {
    tooLarge: (file) => `${file} is groter dan 25 MB.`,
    unsupported: (file) => `${file} is geen ondersteund type. Gebruik PDF, Word (.docx) of een tekstbestand.`,
    noText: (file) =>
      `${file} bevat geen selecteerbare tekst. Het is waarschijnlijk een scan, en gescande pagina's worden nog niet ondersteund.`,
    empty: (file) => `${file} is leeg.`,
  },

  explainer: {
    howEyebrow: "Hoe het werkt",
    steps: [
      {
        title: "Sleep een document hierheen",
        text: "Een cv, een contract, een klantenexport. Het bestand wordt geopend door je browser, op je eigen apparaat. Het wordt niet geüpload.",
      },
      {
        title: "Het model leest het lokaal",
        text: "Een klein AI-model, dat al in deze pagina is gedownload, vindt namen, adressen, e-mailadressen, telefoonnummers, IBAN's en nationale ID-nummers in 27 talen.",
      },
      {
        title: "Deel de veilige versie",
        text: (
          <>
            Elke waarde wordt een plaatshouder zoals <Code>[GIVEN_NAME_1]</Code>. Kopieer het, download het of sleep het
            naar Claude. Plak het antwoord terug om de echte waarden te herstellen.
          </>
        ),
      },
    ],

    onDeviceEyebrow: "Wat is een on-device model?",
    onDeviceTitle: "De AI komt naar je document. Je document gaat nergens heen.",
    onDeviceParagraphs: [
      "De meeste AI draait in een datacenter: je stuurt je tekst ernaartoe en krijgt een antwoord terug. Een on-device model werkt andersom. Het model zelf, ongeveer 25 MB, wordt één keer naar je browser gedownload. Daarna draait het op je eigen processor.",
      "Daarom heeft deze tool geen uploadstap, geen account en geen server die je bestand ontvangt. Aan onze kant valt er niets te hacken, op te vragen of te lekken, omdat je document daar nooit aankomt.",
      "Je kunt dit zelf controleren. Laad de pagina, zet je wifi uit en sleep er een document in. Het werkt nog steeds.",
    ],

    poweredBy: `Mogelijk gemaakt door ${model.maker}`,
    modelTitle: `Gebouwd op ${model.name}, een privacymodel dat klein genoeg is voor een browsertabblad.`,
    modelText: `${model.name} is gemaakt door ${model.maker}, een bedrijf dat AI-modellen bouwt voor telefoons, laptops en browsers in plaats van voor de cloud. Het combineert een taalmodel voor namen en adressen met strenge controles voor gestructureerde gegevens: een kaartnummer of IBAN telt alleen als het controlegetal klopt.`,
    modelLink: `Lees meer over het ${model.name}-model`,

    faqEyebrow: "Eerlijke antwoorden",
    faq: [
      {
        title: "Blijft mijn document echt op mijn apparaat?",
        text: "Ja. Het lezen van het bestand, het vinden van persoonsgegevens en het opbouwen van de gelakte tekst gebeuren allemaal in je browser. De site bestaat uit statische bestanden zonder uploadmogelijkheid, en het beveiligingsbeleid laat de browser verbindingen met andere servers weigeren, op één uitzondering na die hieronder staat.",
      },
      {
        title: "Waar maakt de pagina verbinding mee?",
        text: (
          <>
            Met twee dingen. Deze site, om de pagina en het model te laden. En de licentieserver van {model.maker} (
            <Code>{model.licenseHost}</Code>), waar het model contact mee opneemt om actieve apparaten te tellen. Dat
            verzoek bevat je document niet. De details staan op de <Link href="/privacy/">privacypagina</Link>.
          </>
        ),
      },
      {
        title: "Vindt het alles?",
        text: `Nee, en dat doet geen enkele tool. Volgens de eigen cijfers van ${model.maker} glipt ongeveer één op de tien persoonsgegevens erdoorheen, vooral ongebruikelijke namen en adressen. Lees het resultaat altijd na. Wat het heeft gemist, kun je selecteren en met één klik weglakken.`,
      },
      {
        title: "Zijn weggelakte gegevens nog persoonsgegevens onder de AVG?",
        text: "Vaak wel. Namen vervangen door plaatshouders is pseudonimisering, en de rest van de tekst kan nog steeds naar een persoon wijzen. Deze tool verkleint het risico van het delen van een document. Hij bepaalt niet voor jou of delen is toegestaan. Twijfel je, vraag het dan aan je privacy officer.",
      },
      {
        title: "Welke bestanden werken?",
        text: "PDF's met selecteerbare tekst, Word-documenten (.docx) en platte tekstformaten zoals .txt, .md, .csv en .json. PDF- en Word-bestanden krijg je terug als Markdown-tekst: koppen, lijsten en tabellen blijven behouden waar ze te herkennen zijn, zodat een AI-model het document beter begrijpt. Je krijgt geen PDF met zwarte balken. Gescande pagina's en afbeeldingen worden nog niet ondersteund.",
      },
      {
        title: "Waarom is het gratis?",
        text: (
          <>
            Het kost bijna niets om te draaien, omdat jouw apparaat het werk doet. De code is open source, dus je kunt
            hem lezen, zelf hosten of <Link href={site.repoUrl}>verbeteren op GitHub</Link>.
          </>
        ),
      },
    ],
  },

  footer: {
    openSource: "Open source. Model van",
    privacy: "Privacy",
    terms: "Voorwaarden",
    disclaimer: (
      <>
        {site.name} is een gratis, niet-commercieel persoonlijk project, aangeboden zoals het is en zonder enige
        garantie. Automatisch weglakken kan persoonsgegevens missen. Controleer het resultaat altijd voordat je het
        deelt. Je blijft zelf verantwoordelijk voor wat je deelt en voor de vraag of je het mag delen. Zie de{" "}
        <Link href="/terms/">voorwaarden</Link>.
      </>
    ),
    builtBy: "Gemaakt door",
    builtFrom: "Gemaakt in Nederland",
    flagLabel: "Vlag van Nederland",
  },

  legal: {
    privacy: "Privacy",
    terms: "Voorwaarden",
    lastUpdated: "Laatst bijgewerkt",
  },
};
