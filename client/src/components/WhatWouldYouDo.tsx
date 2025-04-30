import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Check, HelpCircle, Award, FileBadge2, BookOpen, ArrowRightCircle } from 'lucide-react';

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
    <div className="mt-8 mb-10">
      {/* Top ribbon to make the component stand out */}
      <div className="absolute left-0 right-0 h-1 bg-[#FF6B00]/20 -mt-8"></div>
      
      <div className="relative">
        {/* Title with styling that matches the story modal */}
        <div className="flex justify-between items-center border-b border-[#3d3d3d] pb-2 mb-4">
          <div className="relative">
            <div className="flex items-center">
              <FileBadge2 className="text-[#FF6B00] mr-2 hidden sm:block" size={24} />
              <h2 className="relative text-xl sm:text-2xl font-['Bebas_Neue'] tracking-wide inline-block">
                <span className="relative z-10">Wat zou jij hebben gedaan?</span>
              </h2>
            </div>
          </div>
          
          {/* Mobile-friendly progress indicator - always visible */}
          {!completed && (
            <div className="flex items-center space-x-1">
              {situations.map((s, index) => (
                <div 
                  key={s.id} 
                  className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${currentSituation === index 
                    ? 'bg-[#FF6B00]' 
                    : index < currentSituation 
                      ? 'bg-[#9b3a00]/70' 
                      : 'bg-[#3d3d3d]'}`}
                />
              ))}
            </div>
          )}
        </div>
        
        {/* Classified stamp styling */}
        <div className="absolute -top-4 right-5 rotate-12 z-10 hidden md:block">
          <div className="border-2 border-[#e0d9c5]/40 rounded-sm px-3 py-2">
            <div className="text-[#e0d9c5] text-center font-['Courier_New'] tracking-wider text-xs font-bold">
              GEHEIM
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#242424] border border-[#3d3d3d] rounded-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(155,58,0,0.15)] p-0 relative">
        {/* Decoratieve elementen */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#242424] via-[#FF6B00]/30 to-[#242424]"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#242424] via-[#FF6B00]/30 to-[#242424]"></div>
        
        {/* Paper texture overlay */}
        <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
        
        {!completed ? (
          <div className="p-8">
            {/* Situatieblok met verbeterd oorlogsthema */}
            <div className="mb-5">
              <div className="flex items-center mb-3">
                <div className="h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center bg-[#1a1a1a] border border-[#FF6B00]/50 text-[#FF6B00] font-['Bebas_Neue'] text-lg mr-3">
                  {situation.id}
                </div>
                <h3 className="text-[#FF6B00] font-['Bebas_Neue'] text-lg sm:text-xl flex-1 relative group">
                  <span>{situation.title}</span>
                  <div className="absolute left-0 bottom-0 w-[50%] h-0.5 bg-[#9b3a00]/20"></div>
                </h3>
              </div>
              
              <div className="relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#3d3d3d]"></div>
                <p className="text-[#e0d9c5]/90 font-['Courier_New'] text-sm sm:text-base leading-relaxed pl-4 sm:pl-6">
                  {situation.description}
                </p>
              </div>
            </div>

            {/* Keuzes met verbeterde styling */}
            <div className="my-8">
              <div className="flex items-center mb-4">
                <HelpCircle className="h-4 w-4 text-[#FF6B00] mr-2" />
                <h4 className="text-[#e0d9c5] font-['Bebas_Neue'] tracking-wide text-lg">
                  Wat zou jij doen?
                </h4>
              </div>

              <div className="space-y-3">
                {situation.choices.map((choice) => (
                  <motion.button
                    key={choice.id}
                    onClick={() => handleChoiceSelect(choice.id)}
                    disabled={showResponse}
                    whileHover={{ scale: 1.005, transition: { duration: 0.2 } }}
                    className={`w-full text-left p-5 border transition-all duration-300 font-['Courier_New'] flex items-center group rounded-sm relative overflow-hidden
                      ${selectedChoice === choice.id 
                        ? 'bg-[#1a1a1a] border-[#FF6B00] text-[#e0d9c5]' 
                        : 'border-[#3d3d3d] text-[#e0d9c5]/80 hover:bg-[#1a1a1a] hover:border-[#FF6B00]/50'}
                      ${showResponse && selectedChoice !== choice.id ? 'opacity-40' : ''}
                    `}
                  >
                    {/* Decoratieve achtergrond voor geselecteerde keuze */}
                    {selectedChoice === choice.id && (
                      <div className="absolute inset-0 bg-[#FF6B00]/5 pointer-events-none"></div>
                    )}
                    
                    <div className={`min-w-8 h-8 flex items-center justify-center mr-4 text-sm border-2 transition-all font-['Bebas_Neue']
                      ${selectedChoice === choice.id 
                        ? 'border-[#FF6B00] bg-[#FF6B00]/20 text-[#FF6B00]' 
                        : 'border-[#3d3d3d] group-hover:border-[#FF6B00]/50 group-hover:text-[#FF6B00]'}
                    `}>
                      {choice.id.slice(-1)}
                    </div>
                    <span className="flex-1">{choice.text}</span>
                    
                    {selectedChoice === choice.id && (
                      <Check className="h-5 w-5 text-[#FF6B00] ml-2" />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Sam's reactie met verbeterde styling */}
            <AnimatePresence>
              {showResponse && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.5 }}
                  className="mt-10 mb-4 relative"
                >
                  {/* Decoratieve lijn tussen de keuze en het antwoord */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-8 border-l-2 border-b-2 border-[#3d3d3d]"></div>
                  
                  <div className="bg-[#1a1a1a] border border-[#3d3d3d] p-6 rounded-sm mt-8">
                    <div className="flex items-center mb-3">
                      <Award className="text-[#FF6B00] mr-2" size={20} />
                      <h4 className="text-[#e0d9c5] font-['Bebas_Neue'] tracking-wide text-lg flex-1">
                        Wat Samuel deed:
                      </h4>
                    </div>
                    
                    <div className="relative pl-6 mb-6">
                      <div className="absolute top-0 left-0 w-1 h-full bg-[#FF6B00]/50"></div>
                      <p className="text-[#e0d9c5]/90 font-['Courier_New'] leading-relaxed">
                        {situation.samResponse}
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <motion.button 
                        onClick={handleNext}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center text-[#e0d9c5] bg-[#9b3a00]/20 border border-[#FF6B00]/50 py-2 px-4 rounded-sm group transition-colors duration-300 hover:bg-[#9b3a00]/40"
                      >
                        <span className="text-sm font-['Courier_New']">
                          {currentSituation === situations.length - 1 ? 'Afronden' : 'Volgende situatie'}
                        </span>
                        <ArrowRightCircle className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="p-8">
            <div className="flex items-center mb-4">
              <BookOpen className="text-[#FF6B00] mr-2" size={20} />
              <h3 className="text-[#FF6B00] font-['Bebas_Neue'] text-xl relative">
                <span>Reflectie</span>
                <div className="absolute left-0 bottom-0 w-[50%] h-0.5 bg-[#9b3a00]/20"></div>
              </h3>
            </div>
            
            <div className="relative pl-6 mb-6">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#3d3d3d]"></div>
              <p className="text-[#e0d9c5]/90 font-['Courier_New'] leading-relaxed mb-4">
                De keuzes die Sam Esmeijer maakte waren uitzonderlijk — en gevaarlijk. Niet iedereen kon of durfde zulke stappen te zetten. Vaak speelden ook angst, gezin, geloof en persoonlijke omstandigheden mee.
              </p>
              <p className="text-[#e0d9c5]/90 font-['Courier_New'] leading-relaxed mb-4">
                Wat roepen deze situaties bij jou op? Wat zou jij doen in tijden van onderdrukking?
                Deze oefening is bedoeld om stil te staan bij moed, twijfel en verantwoordelijkheid — toen én nu.
              </p>
            </div>
            
            <div className="flex justify-end">
              <motion.button 
                onClick={handleReset}
                whileHover={{ scale: 1.05 }}
                className="flex items-center text-[#e0d9c5] bg-[#9b3a00]/20 border border-[#FF6B00]/50 py-2 px-4 rounded-sm group transition-colors duration-300 hover:bg-[#9b3a00]/40"
              >
                <span className="text-sm font-['Courier_New']">Opnieuw beginnen</span>
                <ArrowRightCircle className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}