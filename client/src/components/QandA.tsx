import { motion } from 'framer-motion';

export default function QandA() {
  return (
    <section className="bg-[#121212] py-16 md:py-24 relative overflow-hidden text-[#e0d9c5]">
      {/* Film grain and paper texture overlays */}
      <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>

      {/* Film scratches effect */}
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJhIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIuNSIvPjxmZVR1cmJ1bGVuY2UgYmFzZUZyZXF1ZW5jeT0iLjAyIiBudW1PY3RhdmVzPSIyIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVCbGVuZCBpbjI9IlNvdXJjZUdyYXBoaWMiIG1vZGU9ImxpZ2h0ZW4iLz48L2ZpbHRlcj48cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjUiIGQ9Ik0wIDBoMjAwTTAgNWgyMDBNMCAxMGgyMDBNMCAxNWgyMDBNMCAyMGgyMDBNMCAyNWgyMDBNMCAzMGgyMDBNMCAzNWgyMDBNMCA0MGgyMDBNMCA0NWgyMDBNMCA1MGgyMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjEiIHRyYW5zZm9ybT0icm90YXRlKDkwIDEwMCAyNTApIi8+PC9zdmc+')]"></div>

      {/* Ambient light effects */}
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#9b3a00] opacity-10 blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#3a3a3a] opacity-10 blur-3xl"></div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-12">
            <h2 className="font-['Bebas_Neue'] text-3xl md:text-4xl tracking-wide mb-4 text-[#e0d9c5] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Achter de schermen van 'Gezichten van Verzet'
            </h2>
            <div className="w-24 h-1 bg-[#9b3a00] mb-3 mx-auto rounded-full" />
            <div className="text-sm font-['Courier_New'] text-[#e0d9c5]/70 uppercase tracking-wider">Een journalistiek productieverslag van 1Almere</div>
          </div>

          {/* War-time document style box */}
          <div className="relative border border-[#3d3d3d] bg-[#1a1a1a] mb-6 p-8">
            {/* Paper texture overlay */}
            <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>

            {/* Classification stamp */}
            <div className="absolute top-3 right-3 rotate-12 z-20 opacity-70">
              <div className="border-2 border-[#e0d9c5]/40 bg-[#121212] rounded-sm px-3 py-2">
                <div className="text-[#e0d9c5] text-center font-['Courier_New'] tracking-wider text-xs font-bold">
                  PRODUCTIE
                </div>
              </div>
            </div>

            <div className="space-y-6 font-['Courier_New'] text-[#e0d9c5] relative z-10">
              <p className="leading-relaxed">
                Gezichten van Verzet is een verhalende podcastserie van 1Almere over de levens van vier verzetsmensen naar wie straten zijn vernoemd in de Verzetswijk van Almere. De afleveringen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere en vertellen hun verhalen in de ik-vorm, met gebruik van AI-stemmen. In dit artikel blikken we terug op het maakproces: waarom we deze serie wilden maken, hoe we te werk gingen, en welke keuzes en dilemma's daarbij speelden.
              </p>

              <p className="leading-relaxed">
                Toen we begonnen met Gezichten van Verzet, wilden we méér doen dan herdenken. We wilden de verhalen van deze vier mensen opnieuw voelbaar maken: niet als standbeeld of straatnaambord, maar als mens van vlees en bloed. De oorlog ligt tachtig jaar achter ons, en juist daarom is het belangrijk om de morele keuzes, de spanning en de risico's van toen opnieuw tot leven te brengen. Niet om te oordelen, maar om te begrijpen.
              </p>

              <p className="leading-relaxed">
                Voor 1Almere is dat een journalistieke taak: lokale geschiedenis zichtbaar en hoorbaar maken. Maar het is ook een maatschappelijke opdracht. Want deze verhalen gaan over moed, over verlies, over verzet tegen een systeem dat mensen uitsloot, vervolgde en vermoordde.
              </p>

              <div className="border-l-4 border-[#FF6B00] pl-6 py-4 my-8 bg-[#1a1a1a]">
                <p className="italic">
                  "We wilden die verhalen van toen vertellen met de middelen van nu. We wilden laten zien wat er vandaag de dag technisch mogelijk is."
                </p>
              </div>

              <p className="leading-relaxed">
                Bij 1Almere zien we AI niet als vervanging van journalistiek, maar als een gereedschap om journalistieke producties te verrijken, te versnellen of om nieuwe vertelvormen te verkennen. In deze serie onderzochten we hoe je AI op een transparante, zorgvuldige manier kunt inzetten bij het reconstrueren van historische verhalen.
              </p>

              <p className="leading-relaxed">
                De AI-stem vergde veel nabewerking: uitspraken van jaartallen, plaatsnamen, of Duitse woorden klopten vaak niet. De montage vergde precisie — ritme, pauzes, adem, stilte. De stem is na ongeveer 15 aanpassingen zo geworden hoe we hem wilden hebben.
              </p>

              <p className="leading-relaxed">
                We vroegen ChatGPT ook om mee te denken over het sounddesign. Hierbij plaatsen we de tekst in scènes en vroegen aan de AI om suggesties voor muziek en geluidseffecten. Ook bij geluidseffecten hebben we opgelet dat ze historisch kloppen. In 1940 had de Nederlandse politie nog geen sirenes. Die hoor je bij ons dan ook niet.
              </p>

              <div className="border-l-4 border-[#FF6B00] pl-6 py-4 my-8 bg-[#1a1a1a]">
                <p className="italic">
                  "Sommige afleveringen raken aan moeilijke onderwerpen: liquidaties, angst, foute keuzes. We wilden dat niet uit de weg gaan. Geen heldenverering, geen zwart-wit, maar juist de grijze zones van het verzet tonen."
                </p>
              </div>

              <p className="leading-relaxed">
                De scripts zijn volledig gebaseerd op het boek Gezichten van Verzetswijk Almere. Maar dat zorgde ook voor een dilemma. In ChatGPT maakten we een prompt die een eerste versie van het script uitschreef, maar dit ging niet zonder slag of stoot. Soms waren feiten net niet juist, of werd een detail uit het boek verkeerd geïnterpreteerd.
              </p>

              <p className="leading-relaxed">
                Voor deze serie zijn familieleden niet actief benaderd. De verhalen zijn gebaseerd op het boek Gezichten van Verzetswijk Almere, dat ook zelf zorgvuldig is samengesteld. Omdat het gaat om mensen die een grote rol speelden in het collectieve geheugen van ons land, is ervoor gekozen om hun verhalen journalistiek te reconstrueren voor het brede publiek.
              </p>

              <p className="leading-relaxed">
                Wat we hopen dat je als luisteraar meeneemt? Misschien dit: dat vrijheid nooit vanzelf spreekt. En dat het mensenwerk is — met alles wat daarbij hoort. Twijfel, moed, verlies, overtuiging. Als deze serie daaraan bijdraagt, dan was het de moeite waard.
              </p>
            </div>
          </div>

          <div className="mt-16 bg-[#1a1a1a] p-8 border border-[#3d3d3d] relative">
            {/* Paper texture overlay */}
            <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>

            {/* Stamp decoration */}
            <div className="absolute -top-8 -right-8 w-16 h-16 rounded-full border-4 border-[#e0d9c5]/20 flex items-center justify-center rotate-12 opacity-50 bg-[#1a1a1a]">
              <span className="text-[#e0d9c5]/70 text-xs font-['Courier_New'] tracking-wider">COLOFON</span>
            </div>

            <h3 className="font-['Bebas_Neue'] text-2xl mb-4 text-[#e0d9c5] tracking-wide relative z-10 pl-4 border-l-4 border-[#9b3a00]">Colofon</h3>
            <p className="text-[#e0d9c5] text-base leading-relaxed mb-4 font-['Courier_New']">
              Gezichten van Verzet is een podcastserie van 1Almere. Het project is inhoudelijk ontwikkeld en geproduceerd 
              door Vincent Smit, die ook hoofdredacteur is van 1Almere. De teksten zijn geschreven op basis van het boek 
              Gezichten van Verzetswijk Almere, in samenspraak met de auteurs Marco Penninkhof en Richard Schuurman.
            </p>
            <p className="text-[#e0d9c5] font-medium">
              Meer informatie: <a href="https://www.1almere.nl" className="text-[#FF6B00] hover:text-[#e0d9c5] transition-colors" target="_blank" rel="noopener noreferrer">www.1almere.nl</a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}