// CONCEPT. Vertaling van de Engelse versie (het .en.tsx-bestand hiernaast). Niet
// door een jurist beoordeeld. Houd beide versies gelijk aan elkaar.
//
// NIET GEVERIFIEERD: de beschrijving van het licentieverzoek hieronder is afgeleid
// uit de SDK. Bevestig de precieze inhoud bij Desert Ant Labs voor publicatie.

import { model, site } from "../../site";

export function PrivacyNl() {
  return (
    <>
      <p>
        Kort gezegd: {site.name} lakt persoonsgegevens in je documenten weg in je eigen browser. Wij ontvangen je
        documenten niet en kunnen ze dus niet lezen, bewaren of delen.
      </p>

      <h2>Wie is verantwoordelijk</h2>
      <p>
        {site.name} is een onafhankelijk, niet-commercieel initiatief van {site.operator.name}, gevestigd in Nederland.
        Er zit geen bedrijf achter. Vragen over privacy kun je sturen naar {site.operator.email}.
      </p>

      <h2>Je documenten</h2>
      <ul>
        <li>
          Een bestand dat je hierheen sleept, kiest of plakt, wordt door je browser geopend en in het geheugen van dit
          tabblad bewaard.
        </li>
        <li>Het uitlezen van de tekst en het herkennen van persoonsgegevens gebeuren op je apparaat, in WebAssembly.</li>
        <li>
          Het document, de gelakte tekst en de lijst met oorspronkelijke waarden worden nooit naar ons of naar iemand
          anders gestuurd.
        </li>
        <li>
          Er wordt niets over je documenten in cookies of browseropslag geschreven. Als je het tabblad sluit of opnieuw
          laadt, is het weg.
        </li>
      </ul>
      <p>
        Omdat de verwerking op je apparaat en onder jouw controle plaatsvindt, zijn wij geen verwerker van de
        persoonsgegevens in je documenten. Je blijft zelf verantwoordelijk voor wat je met een document doet, ook met
        de gelakte versie.
      </p>

      <h2>Waar je browser wel verbinding mee maakt</h2>
      <ul>
        <li>
          <strong>Deze website.</strong> Om de pagina, de modelbestanden en de lettertypen te laden. De bestanden worden
          gehost door <a href={site.hosting.privacyUrl} rel="noreferrer">{site.hosting.provider}</a>, een bedrijf uit de
          Verenigde Staten dat ze levert vanuit het datacenter in zijn wereldwijde netwerk dat het dichtst bij jou
          staat. Zoals bij elke website verwerkt de host je IP-adres en basisgegevens van het verzoek om de bestanden
          te leveren en de dienst veilig te houden. Dat kan buiten de Europese Unie gebeuren.
        </li>
        <li>
          <strong>De licentieserver van {model.maker}</strong> (<code>{model.licenseHost}</code>). Het {model.name}
          -model neemt hier contact mee op om een actief apparaat te registreren voor de licentie. Het verzoek bevat
          een willekeurige installatie-ID en licentiegegevens en, zoals elk verzoek, je IP-adres. Het bevat niet je
          document of iets wat daaruit afkomstig is. De ID en de licentie worden in de site-opslag van je browser
          bewaard, zodat het verzoek niet bij elk bezoek wordt herhaald. {model.maker} is verantwoordelijk voor die
          verwerking. Zie hun voorwaarden op <a href={model.licenseUrl} rel="noreferrer">{model.licenseUrl}</a>.
        </li>
      </ul>
      <p>
        De site stuurt een Content Security Policy mee die je browser opdraagt verbindingen met elk ander adres te
        blokkeren.
      </p>

      <h2>Wat we niet doen</h2>
      <ul>
        <li>Geen accounts en geen aanmelding.</li>
        <li>Geen analytics, advertenties of trackingcookies.</li>
        <li>Geen lettertypen, scripts of ingesloten inhoud van derden.</li>
      </ul>

      <h2>Browseropslag</h2>
      <p>
        De modelbestanden (ongeveer 25 MB) worden in de privéopslag van je browser voor deze site bewaard, zodat ze
        niet opnieuw gedownload hoeven te worden. Als je de site op een andere taal zet, wordt die keuze ook in je
        browser bewaard, zodat de site hem onthoudt. Je kunt beide altijd verwijderen door de sitegegevens te wissen in
        de instellingen van je browser.
      </p>

      <h2>Het resultaat delen</h2>
      <p>
        Als je de gelakte tekst kopieert, downloadt of naar een andere dienst sleept, zoals Claude, gelden de
        voorwaarden en het privacybeleid van die dienst. Weglakken verkleint het risico, maar maakt een document niet
        anoniem: automatische herkenning mist sommige waarden, en de overgebleven tekst kan nog steeds naar een persoon
        te herleiden zijn. Controleer het resultaat voordat je het deelt.
      </p>

      <h2>Je rechten</h2>
      <p>
        Op grond van de AVG heb je het recht op inzage, correctie en verwijdering van je persoonsgegevens, het recht om
        bezwaar te maken tegen de verwerking ervan en het recht om een klacht in te dienen bij je toezichthouder. Omdat
        wij geen documenten en geen accounts hebben, zijn de hierboven beschreven verzoekgegevens de enige gegevens die
        op jou betrekking kunnen hebben. Neem voor elk verzoek contact op via {site.operator.email}.
      </p>

      <h2>Wijzigingen</h2>
      <p>
        Als de manier waarop de tool met gegevens omgaat verandert, verandert deze pagina eerst. De volledige
        geschiedenis is openbaar in de <a href={site.repoUrl} rel="noreferrer">broncode-repository</a>.
      </p>
    </>
  );
}
