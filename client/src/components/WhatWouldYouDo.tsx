import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

// Typen voor het keuze verhaal
type Choice = {
  id: string;
  text: string;
};

type Situation = {
  id: number;
  title: string;
  description: string;
  choices: Choice[];
  samResponse: string;
};

// Data voor het keuzeverhaal over Samuel Esmeijer
const situations: Situation[] = [
  {
    id: 1,
    title: "Situatie 1 — Je kiest een beroep",
    description: "Je bent net klaar met je opleiding. Je besluit politieman te worden. Maar het Nederlandse korps staat onder toezicht van de Duitse bezetter en werkt op verschillende plekken mee aan vervolging.",
    choices: [
      { id: "1A", text: "Ik zoek ander werk." },
      { id: "1B", text: "Ik word politieman, maar hou me afzijdig." },
      { id: "1C", text: "Ik word politieman en probeer te begrijpen hoe het systeem werkt." }
    ],
    samResponse: "Sam meldde zich aan als volontair en begon zijn opleiding tot adjunct-inspecteur in Zeist. Hij groeide op in een streng-gereformeerd gezin en had al vóór de oorlog zijn zorgen geuit over het nazisme."
  },
  {
    id: 2,
    title: "Situatie 2 — Je hoort dat er Joodse gezinnen opgepakt gaan worden",
    description: "Tijdens je werk krijg je informatie over geplande arrestaties. Niemand anders weet dat jij dat weet.",
    choices: [
      { id: "2A", text: "Ik zwijg — het is te gevaarlijk." },
      { id: "2B", text: "Ik speel het via-via door." },
      { id: "2C", text: "Ik probeer de mensen direct te waarschuwen." }
    ],
    samResponse: "Sam gebruikte informatie uit het korps om meerdere Joodse gezinnen te waarschuwen en te helpen. Hij sloot zich aan bij het verzet en gebruikte de schuilnaam 'Paul'."
  },
  {
    id: 3,
    title: "Situatie 3 — Je krijgt een bevel van hogerhand",
    description: "Nederlandse agenten moeten in opleiding bij de SS. Je weet: dit is geen gewone training. Weigeren betekent ontslag en mogelijk vervolging.",
    choices: [
      { id: "3A", text: "Ik volg het bevel." },
      { id: "3B", text: "Ik probeer er onderuit te komen." },
      { id: "3C", text: "Ik weiger." }
    ],
    samResponse: "Sam weigerde en kreeg oneervol ontslag. Daarna sloot hij zich volledig aan bij de gewapende tak van het verzet."
  },
  {
    id: 4,
    title: "Situatie 4 — Je krijgt de leiding over een knokploeg",
    description: "De groep pleegt overvallen op kantoren, gevangenissen en voert soms liquidaties uit van verraders. Je ervaring als politieman is waardevol.",
    choices: [
      { id: "4A", text: "Ik help achter de schermen." },
      { id: "4B", text: "Ik help mee, maar wil geen dodelijke acties." },
      { id: "4C", text: "Ik neem de leiding, onder strikte voorwaarden." }
    ],
    samResponse: "Sam leidde knokploegen in Rotterdam en omliggende regio's. Hij gaf in oktober 1944 het bevel dat liquidaties alleen mochten met schriftelijke toestemming van het hoofdkwartier. Volgens tijdgenoten worstelde hij zichtbaar met die verantwoordelijkheid."
  },
  {
    id: 5,
    title: "Situatie 5 — Je hoort dat verzetsleiders zijn gearresteerd",
    description: "Je kameraad Jan van Bijnen wil een verkenning doen bij de Willem III-kazerne in Apeldoorn, waar de leiders worden vastgehouden. Er is geen uitgewerkt plan. Het gebied is zwaar bewaakt.",
    choices: [
      { id: "5A", text: "Ik blijf achter." },
      { id: "5B", text: "Ik wacht op een beter plan." },
      { id: "5C", text: "Ik ga mee op verkenning." }
    ],
    samResponse: "Sam ging mee. Ze werden opgemerkt door een Duitse officier. Sam trok zijn pistool, maar het ketste. Hij werd op de vlucht doodgeschoten. Hij was 23 jaar."
  }
];

export default function WhatWouldYouDo() {
  const [currentSituation, setCurrentSituation] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showResponse, setShowResponse] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);

  const handleChoiceSelect = (choiceId: string) => {
    setSelectedChoice(choiceId);
    setShowResponse(true);
  };

  const handleNext = () => {
    if (currentSituation < situations.length - 1) {
      setCurrentSituation(prev => prev + 1);
      setSelectedChoice(null);
      setShowResponse(false);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentSituation(0);
    setSelectedChoice(null);
    setShowResponse(false);
    setCompleted(false);
  };

  const situation = situations[currentSituation];

  return (
    <div className="mt-10 mb-10">
      <div className="relative">
        {/* Title with styling that matches the story modal */}
        <h2 className="relative text-2xl sm:text-3xl font-['Bebas_Neue'] tracking-wide mb-6 inline-block border-b border-[#9b3a00]/50 pb-1">
          <span className="relative z-10">Wat zou jij hebben gedaan?</span>
          <div className="absolute left-0 bottom-0 w-[30%] h-1.5 bg-[#9b3a00]/30 -z-10 translate-y-1 transition-all"></div>
        </h2>
        
        {/* Classified stamp styling */}
        <div className="absolute -top-4 right-5 rotate-12 z-10 hidden md:block">
          <div className="border-2 border-[#e0d9c5]/40 rounded-sm px-3 py-2">
            <div className="text-[#e0d9c5] text-center font-['Courier_New'] tracking-wider text-xs font-bold">
              GEHEIM
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#242424] border border-[#3d3d3d] rounded-sm overflow-hidden transition-all duration-300 hover:bg-[#2a2a2a] p-0">
        {/* Paper texture overlay */}
        <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
        
        {!completed ? (
          <div className="p-6">
            {/* Situatieblok met oorlogsthema */}
            <div className="mb-6">
              <h3 className="text-[#FF6B00] font-['Bebas_Neue'] text-xl mb-2 flex items-center relative group">
                <div className="mr-3 text-sm px-1.5 py-0.5 border border-[#FF6B00]/30 font-mono">
                  {situation.id}/5
                </div>
                <span>{situation.title}</span>
                <div className="absolute left-0 bottom-0 w-full scale-x-0 h-0.5 bg-[#FF6B00]/30 -z-10 translate-y-1 group-hover:scale-x-100 transition-transform origin-left"></div>
              </h3>
              <p className="text-[#e0d9c5]/90 font-['Courier_New'] leading-relaxed">
                {situation.description}
              </p>
            </div>

            {/* Keuzes tonen */}
            <div className="my-8">
              <h4 className="text-[#e0d9c5] font-['Bebas_Neue'] mb-4 tracking-wide text-lg border-b border-[#3d3d3d] pb-2">
                Wat zou jij doen?
              </h4>

              <div className="space-y-3">
                {situation.choices.map((choice) => (
                  <button
                    key={choice.id}
                    onClick={() => handleChoiceSelect(choice.id)}
                    disabled={showResponse}
                    className={`w-full text-left p-4 border transition-all duration-300 hover:border-[#9b3a00] font-['Courier_New'] flex items-center group
                      ${selectedChoice === choice.id 
                        ? 'bg-[#9b3a00]/20 border-[#9b3a00] text-[#e0d9c5]' 
                        : 'border-[#3d3d3d] text-[#e0d9c5]/80 hover:bg-[#2d2d2d]'}
                      ${showResponse && selectedChoice !== choice.id ? 'opacity-50' : ''}
                    `}
                  >
                    <div className={`w-6 h-6 flex items-center justify-center mr-3 text-xs border transition-all
                      ${selectedChoice === choice.id 
                        ? 'border-[#9b3a00] bg-[#9b3a00]/30 text-[#FF6B00]' 
                        : 'border-[#3d3d3d] group-hover:border-[#9b3a00]/50'}
                    `}>
                      {choice.id.slice(-1)}
                    </div>
                    {choice.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Sam's reactie tonen na een keuze */}
            <AnimatePresence>
              {showResponse && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.5 }}
                  className="my-8 border-l-4 border-[#FF6B00] pl-4 py-2 bg-[#1a1a1a]"
                >
                  <h4 className="text-[#e0d9c5] font-['Bebas_Neue'] mb-3 tracking-wide flex items-center">
                    <span className="text-[#FF6B00] mr-2">→</span>
                    Wat Sam deed:
                  </h4>
                  <p className="text-[#e0d9c5]/90 font-['Courier_New'] leading-relaxed">
                    {situation.samResponse}
                  </p>

                  <button 
                    onClick={handleNext}
                    className="mt-4 flex items-center text-[#FF6B00] text-sm font-['Courier_New'] group transition-all duration-300 hover:text-[#e0d9c5]"
                  >
                    <span>{currentSituation === situations.length - 1 ? 'Afronden' : 'Volgende situatie'}</span>
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="p-6">
            <h3 className="text-[#FF6B00] font-['Bebas_Neue'] text-xl mb-4">Reflectie</h3>
            <p className="text-[#e0d9c5]/90 font-['Courier_New'] leading-relaxed mb-4">
              De keuzes die Sam Esmeijer maakte waren uitzonderlijk — en gevaarlijk. Niet iedereen kon of durfde zulke stappen te zetten. Vaak speelden ook angst, gezin, geloof en persoonlijke omstandigheden mee.
            </p>
            <p className="text-[#e0d9c5]/90 font-['Courier_New'] leading-relaxed mb-6">
              Wat roepen deze situaties bij jou op? Wat zou jij doen in tijden van onderdrukking?
              Deze oefening is bedoeld om stil te staan bij moed, twijfel en verantwoordelijkheid — toen én nu.
            </p>
            
            <button 
              onClick={handleReset}
              className="mt-2 flex items-center text-[#FF6B00] text-sm font-['Courier_New'] group transition-all duration-300 hover:text-[#e0d9c5]"
            >
              <span>Opnieuw beginnen</span>
              <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}