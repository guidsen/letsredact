// CONCEPT. Vertaling van de Engelse versie (het .en.tsx-bestand hiernaast). Niet
// door een jurist beoordeeld. Houd beide versies gelijk aan elkaar.
// De bepaling over toepasselijk recht is nog een TODO.

import { model, site } from "../../site";

export function TermsNl() {
  return (
    <>
      <p>
        {site.name} is een gratis tool waarmee je persoonsgegevens uit documenten haalt voordat je ze deelt. Het is een
        onafhankelijk, niet-commercieel initiatief van {site.operator.name}, gevestigd in Nederland. Door de tool te
        gebruiken ga je akkoord met deze voorwaarden.
      </p>

      <h2>Een persoonlijk project</h2>
      <p>
        {site.name} wordt door één persoon in zijn eigen tijd gebouwd en onderhouden, zonder betaling en zonder bedrijf
        erachter. Het wordt aangeboden om te helpen, zonder belofte dat het volledig, juist, beschikbaar of geschikt
        voor jouw doel is. Is dat voor jouw situatie niet aanvaardbaar, bijvoorbeeld omdat je beroepsmatig met
        gevoelige gegevens werkt, vertrouw dan niet alleen op deze tool.
      </p>

      <h2>Wat de tool doet</h2>
      <p>
        De tool draait een AI-model in je browser dat persoonsgegevens zoekt en door plaatshouders vervangt. Je
        documenten blijven op je apparaat. Hoe er met gegevens wordt omgegaan, staat op de{" "}
        <a href="/privacy/">privacypagina</a>.
      </p>

      <h2>Herkenning is niet perfect</h2>
      <p>
        Automatische herkenning mist sommige persoonsgegevens en markeert soms gewone woorden. De tool is een
        hulpmiddel, geen garantie. Je moet het resultaat zelf controleren voordat je het deelt. Een gelakt document kan
        onder de AVG nog steeds persoonsgegevens bevatten en kan nog steeds vertrouwelijke informatie bevatten.
      </p>

      <h2>Jouw verantwoordelijkheden</h2>
      <ul>
        <li>Jij bepaalt of je een document mag verwerken en delen, gelakt of niet.</li>
        <li>Je houdt je aan de regels van je organisatie en van de dienst waarmee je het resultaat deelt.</li>
        <li>Je gebruikt de tool niet voor iets onrechtmatigs.</li>
      </ul>

      <h2>Geen juridisch advies</h2>
      <p>
        Niets op deze site is juridisch advies of compliance-advies. Het gebruik van de tool maakt een werkwijze niet
        vanzelf AVG-conform.
      </p>

      <h2>Geen garantie</h2>
      <p>
        De tool wordt gratis en "zoals hij is" aangeboden, zonder enige garantie. Je gebruikt hem op eigen risico. Voor
        zover de wet dat toelaat, is {site.operator.name} niet aansprakelijk voor schade die voortvloeit uit het
        gebruik van de tool of uit het vertrouwen op de uitvoer ervan, waaronder persoonsgegevens die niet zijn
        herkend, gegevens die ten onrechte zijn gemarkeerd, of het niet beschikbaar zijn van de tool. Niets in deze
        voorwaarden beperkt aansprakelijkheid die wettelijk niet kan worden beperkt, zoals aansprakelijkheid voor opzet
        of bewuste roekeloosheid.
      </p>

      <h2>Software en licenties</h2>
      <p>
        De broncode van deze site is open source en beschikbaar op{" "}
        <a href={site.repoUrl} rel="noreferrer">{site.repoUrl}</a> onder de daar vermelde licentie. Het {model.name}
        -model en de bijbehorende runtime zijn gemaakt door {model.maker} en vallen onder een aparte licentie, de{" "}
        <a href={model.licenseUrl} rel="noreferrer">{model.maker} Source-Available License</a>.
      </p>

      <h2>Beschikbaarheid en wijzigingen</h2>
      <p>
        De tool kan op elk moment veranderen of stoppen, en deze voorwaarden kunnen worden aangepast. De actuele versie
        staat altijd op deze pagina.
      </p>

      <h2>Toepasselijk recht</h2>
      <p>TODO: toepasselijk recht en bevoegde rechter, vast te stellen met een jurist.</p>

      <h2>Contact</h2>
      <p>{site.operator.email}</p>
    </>
  );
}
