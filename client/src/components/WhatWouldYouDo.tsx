import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation, Variants } from 'framer-motion';
import { ChevronRight, Check, HelpCircle, Award, FileBadge2, BookOpen, ArrowRightCircle, 
  AlertCircle, Clock, FileWarning, Sparkles, ShieldAlert, Skull, Target, ScrollText } from 'lucide-react';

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

// Data voor het keuzeverhaal over de verzetshelden
const samuelSituations: Situation[] = [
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

const biesSituations: Situation[] = [
  {
    id: 1,
    title: "Situatie 1 — De bezetter neemt controle over het spoor",
    description: "Je werkt als kapitein van de Generale Staf bij de Staatsspoorwegen in Bandoeng. Na de Japanse overgave op Java word je als 'Nipponwerker' verplicht ingezet door de bezetter. Je hebt zicht op militaire transporten.",
    choices: [
      { id: "1A", text: "Ik werk mee en hoop zo uit de problemen te blijven." },
      { id: "1B", text: "Ik werk mee, maar verzamel in het geheim informatie." },
      { id: "1C", text: "Ik probeer sabotage te plegen en collega's te helpen." }
    ],
    samResponse: "Bies bleef op zijn post en speelde via collega's informatie door aan verzetscontacten. Hij hielp gezinnen van spoorwegmedewerkers en KNIL'ers met voedsel, kleding en geld."
  },
  {
    id: 2,
    title: "Situatie 2 — Je krijgt contact met andere verzetsmensen",
    description: "Je ontmoet andere mensen die zich verzetten tegen de Japanse overheersing, onder wie een journalist en een Britse officier in Australische dienst. Je weet dat de Japanse geheime politie keihard optreedt.",
    choices: [
      { id: "2A", text: "Ik houd afstand — het is te gevaarlijk." },
      { id: "2B", text: "Ik luister en geef beperkte hulp." },
      { id: "2C", text: "Ik bouw mee aan een netwerk voor sabotage en inlichtingen." }
    ],
    samResponse: "Bies werd leider van de Groep de Lange, waarin hij sabotage, wapendiefstal, onderduik en communicatie met geallieerden coördineerde. Hij gebruikte de schuilnaam De Graaf en werkte samen met onder andere pastoor De Bekker en zijn zoon Henk."
  },
  {
    id: 3,
    title: "Situatie 3 — Je hoort dat de Japanners op je spoor zitten",
    description: "Er is verraad geweest. Iemand noemt jouw schuilnaam én je functie. Anderen raden je aan te vluchten, maar je hebt je gezin nog bij je.",
    choices: [
      { id: "3A", text: "Ik probeer te ontsnappen." },
      { id: "3B", text: "Ik stuur mijn gezin weg en blijf zelf." },
      { id: "3C", text: "Ik blijf en accepteer wat komt — het hoort bij mijn keuze." }
    ],
    samResponse: "Bies weigerde te vluchten zolang zijn gezin niet veilig was. Hij bleef op zijn post, ondanks waarschuwingen, en werd op 27 augustus 1942 gearresteerd. Zijn zoon wist wel te ontsnappen."
  },
  {
    id: 4,
    title: "Situatie 4 — Je staat terecht voor een Japanse krijgsraad",
    description: "Je weet dat je veroordeeld zult worden. Wat je ook zegt, de straf is waarschijnlijk executie. Je krijgt het woord.",
    choices: [
      { id: "4A", text: "Ik zwijg of probeer straf te ontlopen." },
      { id: "4B", text: "Ik spreek over plicht, maar houd het kort." },
      { id: "4C", text: "Ik spreek openlijk over trouw aan je land." }
    ],
    samResponse: "Tijdens zijn proces sprak De Lange de krijgsraad toe. Hij zei dat hij geen spijt had en zijn trouw had gezworen aan Hare Majesteit. \"Al zou ik tien keer herleven, dan zou ik tien keer opnieuw mijn leven voor mijn land geven.\" De rechters zouden hem hebben gesalueerd."
  }
];

const helenaSituations: Situation[] = [
  {
    id: 1,
    title: "Situatie 1 – Jongens moeten naar Duitsland",
    description: "De bezetter roept jonge mannen op voor dwangarbeid. Je kent gezinnen die in paniek zijn. Je huis is ruim, maar je hebt een gezin met vijf kinderen.",
    choices: [
      { id: "1A", text: "Ik verwijs mensen door naar anderen." },
      { id: "1B", text: "Ik bied hulp als er echt geen andere opties zijn." },
      { id: "1C", text: "Ik stel mijn huis actief open als schuiladres." }
    ],
    samResponse: "Helena en haar man boden direct onderdak. Hun huis in Winterswijk werd een belangrijk schuiladres, bekend bij onderduikers als dat van 'Tante Riek' en 'Oom Piet'."
  },
  {
    id: 2,
    title: "Situatie 2 – Je kunt het verzet helpen organiseren",
    description: "Dominee Frits Slomp is ondergedoken. Hij wil iets doen, maar twijfelt. Jij kent het veld, en je weet hoe hard een landelijke structuur nodig is.",
    choices: [
      { id: "2A", text: "Ik luister en laat hem zelf beslissen." },
      { id: "2B", text: "Ik wijs hem op zijn verantwoordelijkheid, maar laat de keuze aan hem." },
      { id: "2C", text: "Ik spreek hem direct aan en vraag hem het voortouw te nemen." }
    ],
    samResponse: "Helena legde hem een duidelijke vraag voor: \"Is het werkelijk zo erg je leven te geven, als daarmee duizenden jongens worden gered?\" Maar ze dwong hem niet. Slomp dacht na, en besloot: \"Ik doe het.\" Zo werd de LO geboren."
  },
  {
    id: 3,
    title: "Situatie 3 – De druk wordt te groot",
    description: "Je huis is vol, je gezondheid lijdt eronder, de buurt roddelt. Familie zegt: stop, dit gaat mis. Maar de hulpvraag groeit met de dag.",
    choices: [
      { id: "3A", text: "Ik trek me terug om bij te komen." },
      { id: "3B", text: "Ik blijf actief, maar op kleinere schaal." },
      { id: "3C", text: "Ik ga door zoals ik begonnen ben." }
    ],
    samResponse: "Helena bleef actief, maar paste zich aan. Ze reisde minder vanuit huis, zocht hulp van anderen, en verdeelde het werk. Haar man zei later: \"Het was op het laatst geen leven meer.\" Maar ze hield vol."
  },
  {
    id: 4,
    title: "Situatie 4 – Je moet onderduiken",
    description: "De Sicherheitsdienst is je op het spoor. Je kunt onderduiken, maar alleen als je volledig stopt. Geen werk, geen contact. Je wordt afhankelijk van anderen.",
    choices: [
      { id: "4A", text: "Ik respecteer de voorwaarden — veiligheid eerst." },
      { id: "4B", text: "Ik probeer toch weer in beweging te komen." },
      { id: "4C", text: "Ik vlucht naar het buitenland." }
    ],
    samResponse: "Helena dook onder bij een sigarenfabrikant in Bennekom, maar vroeg via-via om valse papieren. Toen die werden onderschept, viel de SD binnen. Ze werd gearresteerd en uiteindelijk gedeporteerd naar Ravensbrück."
  }
];

const fransSituations: Situation[] = [
  {
    id: 1,
    title: "Situatie 1 – Je drukpers wordt een wapen",
    description: "Je bent een gerespecteerd vakdrukker. Via contacten uit de kunstwereld word je gevraagd om persoonsbewijzen te vervalsen voor onderduikers. Je weet: als je instapt, is er geen weg terug. Dit werk is illegaal, levensgevaarlijk, en je kunt niemand in vertrouwen nemen.",
    choices: [
      { id: "1A", text: "Ik weiger. Mijn vak is kunst, geen sabotage." },
      { id: "1B", text: "Ik help op kleine schaal, zolang ik anoniem blijf." },
      { id: "1C", text: "Ik gebruik mijn drukpers bewust als wapen en sluit me aan." }
    ],
    samResponse: "Frans sloot zich aan bij de Persoonsbewijzencentrale. Hij maakte van zijn drukkerij een ondergrondse werkplaats. In het geheim drukte hij op zondagen tienduizenden valse persoonsbewijzen en bonkaarten. Hij nam technische en morele verantwoordelijkheid voor de vervalsingen."
  },
  {
    id: 2,
    title: "Situatie 2 – Je kunt je medewerkers in gevaar brengen",
    description: "Je kunt dit werk niet alleen doen. Je hebt hulp nodig van mensen in je eigen bedrijf. Hoe meer mensen meedoen, hoe groter de kans dat het uitkomt. Maar zonder hen red je het niet.",
    choices: [
      { id: "2A", text: "Ik werk alleen. Zo neem ik geen risico met andermans leven." },
      { id: "2B", text: "Ik laat anderen meewerken, maar vertel ze zo min mogelijk." },
      { id: "2C", text: "Ik betrek alleen de meest betrouwbare mensen en deel het risico." }
    ],
    samResponse: "Frans betrok een klein aantal medewerkers, op basis van vertrouwen. Ze werkten in volledige stilte, op momenten dat niemand anders aanwezig was. Hij nam alle verantwoordelijkheid op zich om hen te beschermen. Tot het eind bleef hij volhouden dat hij alleen handelde."
  },
  {
    id: 3,
    title: "Situatie 3 – De SD komt dichterbij",
    description: "Na de arrestatie van je collega Gerrit Jan van der Veen is het duidelijk: jullie groep wordt gevolgd. Anderen smeken je om onder te duiken. Je weet dat je arrestatie elk moment kan komen.",
    choices: [
      { id: "3A", text: "Ik duik onder. Ik ben te belangrijk voor het werk." },
      { id: "3B", text: "Ik verhuis naar een ander adres, maar blijf werken." },
      { id: "3C", text: "Ik blijf waar ik ben, uit overtuiging en loyaliteit." }
    ],
    samResponse: "Frans weigerde onder te duiken. Hij geloofde in zijn taak en wilde solidair zijn met zijn verzetsgenoten. In zijn afscheidsbrief schreef hij dat hij dit besluit bewust had genomen, en dat hij er geen spijt van had."
  },
  {
    id: 4,
    title: "Situatie 4 – Je kunt schuld afschuiven",
    description: "Je zit gevangen. De SD ondervraagt je. Je weet dat als je wijst naar anderen, je misschien je eigen leven redt. De druk is enorm. Je weet ook: als jij zwijgt, lopen anderen mogelijk gevaar.",
    choices: [
      { id: "4A", text: "Ik geef gedeeltelijke informatie, om tijd te rekken." },
      { id: "4B", text: "Ik zwijg — wat er ook gebeurt." },
      { id: "4C", text: "Ik neem alle schuld op me, om anderen te beschermen." }
    ],
    samResponse: "Frans nam in zijn verhoor de volledige verantwoordelijkheid op zich. Hij verklaarde dat hij alleen had gehandeld en waarschuwde expliciet dat Van der Veen níet degene was die hem had verraden. Hij probeerde zo zijn collega's te beschermen, zelfs in zijn laatste uren."
  }
];

interface WhatWouldYouDoProps {
  heroId?: number; // 1 voor Samuel, 2 voor Bies, etc.
}

// Animatievarianten
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: { duration: 0.4 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      type: "spring", 
      stiffness: 150, 
      damping: 15 
    } 
  }
};

const choiceVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      type: "spring", 
      stiffness: 150 
    } 
  },
  hover: { 
    scale: 1.02, 
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    y: -2,
    transition: { 
      type: "spring", 
      stiffness: 300, 
      damping: 20 
    } 
  },
  tap: { 
    scale: 0.98,
    boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
    transition: { 
      type: "spring", 
      stiffness: 400, 
      damping: 17 
    } 
  },
  selected: {
    backgroundColor: "rgba(255, 107, 0, 0.25)",
    borderColor: "#FF6B00",
    boxShadow: "0 0 0 2px rgba(255, 107, 0, 0.5)",
  }
};

const responseVariants: Variants = {
  hidden: { opacity: 0, y: 20, height: 0 },
  visible: { 
    opacity: 1, 
    y: 0,
    height: "auto",
    transition: { 
      type: "spring", 
      stiffness: 100, 
      damping: 15 
    } 
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.3 }
  }
};

// Pictogrammen voor verschillende typen dilemma's
const situationIcons = [
  <ShieldAlert className="text-[#FF6B00]" />,
  <AlertCircle className="text-[#FF6B00]" />,
  <FileWarning className="text-[#FF6B00]" />,
  <Target className="text-[#FF6B00]" />,
  <Skull className="text-[#FF6B00]" />
];

export default function WhatWouldYouDo({ heroId = 1 }: WhatWouldYouDoProps) {
  // State
  const [currentSituation, setCurrentSituation] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showResponse, setShowResponse] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  
  // Refs voor scroll animaties
  const containerRef = useRef<HTMLDivElement>(null);
  const responseRef = useRef<HTMLDivElement>(null);
  
  // Animation controls
  const controls = useAnimation();
  const titleControls = useAnimation();
  const backgroundControls = useAnimation();
  
  // Event handlers
  const handleChoiceSelect = (choiceId: string) => {
    setSelectedChoice(choiceId);
    setShowResponse(true);
    
    // Animate background
    backgroundControls.start({
      backgroundColor: "rgba(155, 58, 0, 0.08)",
      transition: { duration: 1.5, ease: "easeOut" }
    });
    
    // Scroll to response after selection
    setTimeout(() => {
      if (responseRef.current) {
        responseRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleNext = () => {
    // Animation sequence for next situation
    controls.start({
      opacity: 0,
      y: -20,
      transition: { duration: 0.3 }
    }).then(() => {
      if (currentSituation < activeSituations.length - 1) {
        setCurrentSituation(prev => prev + 1);
        setSelectedChoice(null);
        setShowResponse(false);
        
        // Reset background color
        backgroundControls.start({
          backgroundColor: "rgba(155, 58, 0, 0)",
          transition: { duration: 0.3 }
        });
        
        // Animate in the new situation
        controls.start({
          opacity: 1,
          y: 0,
          transition: { 
            duration: 0.5,
            type: "spring",
            stiffness: 100
          }
        });
        
        // Scroll to top of container
        if (containerRef.current) {
          containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        setCompleted(true);
      }
    });
  };

  const handleReset = () => {
    controls.start({
      opacity: 0,
      transition: { duration: 0.3 }
    }).then(() => {
      setCurrentSituation(0);
      setSelectedChoice(null);
      setShowResponse(false);
      setCompleted(false);
      
      // Reset background color
      backgroundControls.start({
        backgroundColor: "rgba(155, 58, 0, 0)",
        transition: { duration: 0.3 }
      });
      
      // Animate in the first situation
      controls.start({
        opacity: 1,
        transition: { duration: 0.5 }
      });
    });
  };
  
  // Kies de juiste situaties op basis van heroId
  const activeSituations = 
    heroId === 2 ? biesSituations : 
    heroId === 3 ? helenaSituations :
    heroId === 4 ? fransSituations :
    samuelSituations;
  
  // Stel de juiste naam en jaren in op basis van heroId
  let heroName = "Samuel Esmeijer";
  let heroYears = "1919-1944";
  
  if (heroId === 2) {
    heroName = "Bies de Lange";
    heroYears = "1896-1943";
  } else if (heroId === 3) {
    heroName = "Helena Kuipers-Rietberg";
    heroYears = "1893-1944";
  } else if (heroId === 4) {
    heroName = "Frans Duwaer";
    heroYears = "1911-1944";
  }



  const situation = activeSituations[currentSituation];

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
              <h2 className="relative text-xl sm:text-2xl font-['Bebas_Neue'] tracking-wide inline-block text-white">
                <span className="relative z-10 text-white">Wat zou jij hebben gedaan?</span>
              </h2>
            </div>
          </div>
          
          {/* Held-info met jaartallen */}
          <div className="hidden md:flex items-center">
            <span className="text-white text-sm font-['Courier_New'] tracking-wide">{heroName}</span>
            <span className="text-white/60 text-xs ml-2 font-['Courier_New']">{heroYears}</span>
          </div>
          
          {/* Mobile-friendly progress indicator - always visible */}
          {!completed && (
            <div className="flex items-center space-x-1">
              {activeSituations.map((s, index) => (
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
                <h3 className="text-[#ffffff] font-['Bebas_Neue'] text-lg sm:text-xl flex-1 relative group">
                  <span>{situation.title}</span>
                  <div className="absolute left-0 bottom-0 w-[50%] h-0.5 bg-[#9b3a00]/20"></div>
                </h3>
              </div>
              
              <div className="relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#3d3d3d]"></div>
                <p className="text-white font-['Courier_New'] text-sm sm:text-base leading-relaxed pl-4 sm:pl-6">
                  {situation.description}
                </p>
              </div>
            </div>

            {/* Keuzes met verbeterde styling */}
            <div className="my-8">
              <div className="flex items-center mb-4">
                <HelpCircle className="h-4 w-4 text-[#FF6B00] mr-2" />
                <h4 className="text-white font-['Bebas_Neue'] tracking-wide text-lg">
                  Wat zou jij doen?
                </h4>
              </div>

              <div className="space-y-4">
                {situation.choices.map((choice) => (
                  <div key={choice.id} className="relative">
                    <motion.button
                      onClick={() => handleChoiceSelect(choice.id)}
                      disabled={showResponse}
                      whileHover={{ 
                        scale: 1.01, 
                        transition: { duration: 0.2 } 
                      }}
                      whileTap={{ 
                        scale: 0.98, 
                        transition: { duration: 0.1 } 
                      }}
                      className={`w-full text-left p-5 border transition-all duration-300 font-['Courier_New'] flex items-center group rounded-sm relative overflow-hidden
                        ${selectedChoice === choice.id 
                          ? 'bg-[#1a1a1a] border-[#FF6B00] text-white shadow-[0_0_15px_rgba(255,107,0,0.15)]' 
                          : 'border-[#3d3d3d] text-white hover:bg-[#1a1a1a] hover:border-[#FF6B00]/50'}
                        ${showResponse && selectedChoice !== choice.id ? 'opacity-40 saturate-0' : ''}
                      `}
                    >
                      {/* Decoratieve achtergrond effecten */}
                      <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
                      
                      {/* Film grain effect */}
                      <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
                      
                      {/* Highlight effect for selected choice */}
                      {selectedChoice === choice.id && (
                        <>
                          <div className="absolute inset-0 bg-[#FF6B00]/5 pointer-events-none"></div>
                          <div className="absolute inset-0 box-border bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(255,107,0,0.2)_80%)] pointer-events-none"></div>
                        </>
                      )}
                      
                      {/* Light sweep effect on hover */}
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-1500 ease-in-out"></div>
                      
                      {/* Choice indicator */}
                      <div className={`min-w-8 h-8 flex items-center justify-center mr-4 text-sm border-2 rounded-sm transition-all transform group-hover:rotate-3 font-['Bebas_Neue']
                        ${selectedChoice === choice.id 
                          ? 'border-[#FF6B00] bg-[#FF6B00]/20 text-[#FF6B00] shadow-[0_0_10px_rgba(255,107,0,0.2)]' 
                          : 'border-[#3d3d3d] group-hover:border-[#FF6B00]/50 group-hover:text-[#FF6B00] group-hover:bg-[#FF6B00]/10'}
                      `}>
                        {choice.id.slice(-1)}
                      </div>
                      
                      {/* Choice text */}
                      <span className="flex-1 text-base relative z-10">{choice.text}</span>
                      
                      {/* Arrow indicator on hover */}
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#FF6B00] transform translate-x-[-10px] group-hover:translate-x-0 transition-transform">
                        <ArrowRightCircle size={16} className="ml-1" />
                      </span>
                    </motion.button>
                    
                    {/* Sam's reactie direct onder de geselecteerde keuze - verbeterde weergave */}
                    {selectedChoice === choice.id && showResponse && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mt-3 overflow-hidden relative"
                      >
                        <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-[#FF6B00] via-[#FF6B00]/70 to-transparent"></div>
                        
                        <div className="pl-6 pr-4 py-5 bg-[#1a1a1a]/80 rounded-sm border border-[#3d3d3d]/60 backdrop-blur-sm relative">
                          {/* Vintage paper/card texture overlay */}
                          <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
                          
                          {/* Film grain effect */}
                          <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
                          
                          {/* "Classified" stamp effect */}
                          <div className="absolute top-3 right-5 -rotate-12 opacity-15 select-none pointer-events-none">
                            <div className="border-2 border-[#FF6B00] px-3 py-1 rounded-sm">
                              <span className="text-[#FF6B00] font-['Special_Elite'] text-base tracking-wider uppercase">Historisch feit</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center mb-3 relative z-10">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#FF6B00]/20 border border-[#FF6B00]/60 mr-3">
                              <Award className="text-[#FF6B00]" size={16} />
                            </div>
                            <motion.h5 
                              initial={{ opacity: 0, x: -5 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1, duration: 0.5 }}
                              className="text-white font-['Bebas_Neue'] tracking-wide text-xl relative inline-block"
                            >
                              <span className="relative z-10">Wat {heroId === 2 ? "Bies" : heroId === 3 ? "Helena" : heroId === 4 ? "Frans" : "Samuel"} deed</span>
                              <div className="absolute left-0 bottom-0 w-full h-[2px] bg-[#FF6B00]/30 -z-10"></div>
                            </motion.h5>
                          </div>
                          
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                          >
                            <p className="text-white font-['Courier_New'] text-base leading-relaxed mb-6 relative z-10">
                              {situation.samResponse}
                            </p>
                              
                            <div className="flex justify-end mt-5 relative z-10">
                              <motion.button 
                                onClick={handleNext}
                                whileHover={{ scale: 1.05, boxShadow: "0px 2px 8px rgba(255,107,0,0.15)" }}
                                whileTap={{ scale: 0.98 }}
                                className="flex items-center text-white bg-[#9b3a00]/20 border border-[#FF6B00]/50 py-2 px-4 rounded-sm group transition-all duration-300 hover:bg-[#9b3a00]/40 overflow-hidden relative"
                              >
                                {/* Paper texture overlay */}
                                <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
                                
                                {/* Light sweep effect on hover */}
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-in-out"></div>
                                
                                <span className="text-sm font-['Bebas_Neue'] tracking-wider relative z-10">
                                  {currentSituation === activeSituations.length - 1 ? 'Afronden' : 'Volgende situatie'}
                                </span>
                                <ArrowRightCircle className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1 duration-300" />
                              </motion.button>
                            </div>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>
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
              <p className="text-white font-['Courier_New'] text-base leading-relaxed mb-4">
                {heroId === 2 
                  ? `De keuzes die Bies de Lange maakte waren uitzonderlijk — en gevaarlijk. Als kapitein in Nederlands-Indië stond hij voor moeilijke beslissingen onder Japanse bezetting. Niet iedereen kon of durfde zulke stappen te zetten. Vaak speelden ook angst, gezin, geloof en persoonlijke omstandigheden mee.`
                  : heroId === 3
                  ? `Helena Kuipers-Rietberg maakte keuzes die voortkwamen uit haar geloof, haar netwerk en haar plichtsgevoel. Ze zocht niet de voorgrond — maar liet zich ook niet tegenhouden. Haar kracht zat in het verbinden van mensen, in volhouden ondanks alles.`
                  : heroId === 4
                  ? `Frans Duwaer zette zijn vak, zijn bedrijf en zijn leven in voor een verzetsoperatie waarin papier levens redde. Hij koos voor precisie en verantwoordelijkheid — voor stilte in plaats van erkenning. Zijn keuzes waren technisch én moreel.`
                  : `De keuzes die Sam Esmeijer maakte waren uitzonderlijk — en gevaarlijk. Niet iedereen kon of durfde zulke stappen te zetten. Vaak speelden ook angst, gezin, geloof en persoonlijke omstandigheden mee.`
                }
              </p>
              <p className="text-white font-['Courier_New'] text-base leading-relaxed mb-4">
                Wat roepen deze situaties bij jou op? Wat zou jij doen in tijden van onderdrukking?
                Deze oefening is bedoeld om stil te staan bij moed, twijfel en verantwoordelijkheid — toen én nu.
              </p>
            </div>
            
            <div className="flex justify-end">
              <motion.button 
                onClick={handleReset}
                whileHover={{ scale: 1.05 }}
                className="flex items-center text-white bg-[#9b3a00]/20 border border-[#FF6B00]/50 py-2 px-4 rounded-sm group transition-colors duration-300 hover:bg-[#9b3a00]/40"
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