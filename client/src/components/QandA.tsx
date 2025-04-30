import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { motion } from 'framer-motion';

export default function QandA() {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-['Bebas_Neue'] text-3xl md:text-4xl tracking-wide mb-5 text-center text-[#333]">
            Achter de schermen van Gezichten van Verzet
          </h2>
          <div className="w-24 h-1 bg-[#FF6B00] mb-10 mx-auto rounded-full" />

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="wat-is">
              <AccordionTrigger className="text-xl font-semibold text-gray-800">
                Wat is Gezichten van Verzet?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                Gezichten van Verzet is een verhalende podcastserie van 1Almere over de levens van vier verzetsmensen 
                naar wie straten zijn vernoemd in de Verzetswijk van Almere. De afleveringen zijn gebaseerd op het 
                boek Gezichten van Verzetswijk Almere en vertellen hun verhalen in de ik-vorm, met gebruik van AI-stemmen.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="waarom-serie">
              <AccordionTrigger className="text-xl font-semibold text-gray-800">
                Waarom wilde 1Almere deze serie maken?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                Toen we begonnen met Gezichten van Verzet, wilden we méér doen dan herdenken. We wilden de verhalen van 
                deze vier mensen opnieuw voelbaar maken: niet als standbeeld of straatnaambord, maar als mens van vlees 
                en bloed. De oorlog ligt tachtig jaar achter ons, en juist daarom is het belangrijk om de morele keuzes, 
                de spanning en de risico's van toen opnieuw tot leven te brengen. Niet om te oordelen, maar om te begrijpen. 
                Voor 1Almere is dat een journalistieke taak: lokale geschiedenis toegankelijk maken.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="waarom-ai">
              <AccordionTrigger className="text-xl font-semibold text-gray-800">
                Waarom is er gekozen voor AI in plaats van een traditionele aanpak?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                We wilden die verhalen van toen vertellen met de middelen van nu. We wilden laten zien wat er vandaag de 
                dag technisch mogelijk is. Bij 1Almere zien we AI niet als vervanging van journalistiek, maar als een 
                gereedschap om journalistieke producties te verrijken, te versnellen of om nieuwe vertelvormen te verkennen. 
                In deze serie onderzochten we hoe je AI op een transparante, zorgvuldige manier kunt inzetten bij het 
                reconstrueren van historische verhalen.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="helena-stem">
              <AccordionTrigger className="text-xl font-semibold text-gray-800">
                Waarom klinkt Helena Kuipers-Rietberg als een man?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                Daarnaast kozen we voor een verhalende vorm in de ik-vorm. Zo krijg je als luisteraar de indruk dat je 
                naast iemand staat. De keuze voor een AI-stem was technisch én inhoudelijk: neutraal, ingetogen en betrouwbaar. 
                De AI-stem vergde veel nabewerking: uitspraken van jaartallen, plaatsnamen, of Duitse woorden klopten vaak niet. 
                De montage vergde precisie — ritme, pauzes, adem, stilte. De stem is na ongeveer 15 aanpassingen zo geworden 
                hoe we hem wilden hebben.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="sounddesign">
              <AccordionTrigger className="text-xl font-semibold text-gray-800">
                Hoe hebben jullie het sounddesign aangepakt?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                We vroegen ChatGPT ook om mee te denken over het sounddesign. Hierbij plaatsten we de tekst in scènes en vroegen 
                aan de AI om suggesties voor muziek en geluidseffecten. Ook bij geluidseffecten hebben we opgelet dat ze 
                historisch kloppen. In 1940 had de Nederlandse politie nog geen sirenes. Die hoor je bij ons dan ook niet. 
                En een wapen als de AK-47 bestond toen nog niet — dus dat geluid hoor je ook niet terug. Het zijn misschien 
                kleine dingen, maar ze maken het verschil.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="scripts">
              <AccordionTrigger className="text-xl font-semibold text-gray-800">
                Hoe zijn de scripts tot stand gekomen?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                De scripts zijn volledig gebaseerd op het boek Gezichten van Verzetswijk Almere. Maar dat zorgde ook voor 
                een dilemma. In ChatGPT maakten we een prompt die een eerste versie van het script uitschreef, maar dit 
                ging niet zonder slag of stoot. Soms waren feiten net niet juist, of werd een detail uit het boek verkeerd 
                geïnterpreteerd. Daardoor konden we er nooit blind op vertrouwen. Alles moest grondig worden gecontroleerd 
                en journalistiek geverifieerd, voordat het zelfs maar in de buurt van productie kwam.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="familie">
              <AccordionTrigger className="text-xl font-semibold text-gray-800">
                Waarom zijn familieleden niet betrokken?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                Voor deze serie zijn familieleden niet actief benaderd. De verhalen zijn gebaseerd op het boek Gezichten 
                van Verzetswijk Almere, dat ook zelf zorgvuldig is samengesteld. Omdat het gaat om mensen die een grote 
                rol speelden in het collectieve geheugen van ons land, is ervoor gekozen om hun verhalen journalistiek 
                te reconstrueren voor het brede publiek. Alles is gebaseerd op het onderzoek van de auteurs van het boek. 
                1Almere hoopt dat nabestaanden de serie als een respectvol eerbetoon zullen ervaren.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="meenemen">
              <AccordionTrigger className="text-xl font-semibold text-gray-800">
                Wat wil 1Almere dat luisteraars meenemen uit deze serie?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                Sommige afleveringen raken aan moeilijke onderwerpen: liquidaties, angst, foute keuzes. We wilden dat niet 
                uit de weg gaan. Geen heldenverering, geen zwart-wit, maar juist de grijze zones van het verzet tonen. 
                Juist dat maakt deze verhalen nog altijd relevant. Wat we hopen dat je als luisteraar meeneemt? Misschien dit: 
                dat vrijheid nooit vanzelf spreekt. En dat het mensenwerk is — met alles wat daarbij hoort. Twijfel, moed, 
                verlies, overtuiging. Als deze serie daaraan bijdraagt, is onze missie geslaagd.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="mt-16 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-['Bebas_Neue'] text-2xl mb-4 text-[#333]">Colofon</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Gezichten van Verzet is een podcastserie van 1Almere. Het project is inhoudelijk ontwikkeld en geproduceerd 
              door Vincent Smit, die ook hoofdredacteur is van 1Almere. De teksten zijn geschreven op basis van het boek 
              Gezichten van Verzetswijk Almere, in samenspraak met de auteurs Marco Penninkhof en Richard Schuurman. 
              AI-technologie is ingezet als hulpmiddel bij scripting en voice-over, maar elke aflevering is journalistiek 
              gecontroleerd en met zorg samengesteld.
            </p>
            <p className="text-gray-700 font-medium">
              Meer informatie: <a href="https://www.1almere.nl" className="text-[#FF6B00] hover:underline" target="_blank" rel="noopener noreferrer">www.1almere.nl</a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}