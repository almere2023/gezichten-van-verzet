import { motion } from 'framer-motion';
import verzetswijk from '../assets/Verzetswijk_achterzijde.png';

export default function VerzetswijkSection() {
  return (
    <section className="py-20 relative bg-white text-[#333] overflow-hidden">
      {/* Luchtfoto als achtergrond voor het hele blok */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url('/verzetswijk-luchtfoto.jpg')` }}
      ></div>
      
      {/* Overlay effect over de foto */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 via-white/90 to-orange-50/90"></div>
      
      {/* Modern, subtiel geometrisch patroon */}
      <div className="absolute inset-0 opacity-3 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9Ii4xNSIvPjwvc3ZnPg==')]"></div>
      
      {/* Moderne kleuraccenten - groter en subtielere blur voor meer diepte */}
      <div className="absolute -top-48 -right-48 w-96 h-96 rounded-full bg-blue-100 opacity-20 blur-3xl"></div>
      <div className="absolute -bottom-48 -left-48 w-96 h-96 rounded-full bg-orange-100 opacity-20 blur-3xl"></div>
      <div className="absolute top-1/3 left-1/4 w-48 h-48 rounded-full bg-blue-50 opacity-15 blur-3xl"></div>
      
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            className="w-full lg:w-1/2 mb-8 lg:mb-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Moderne titel met verbeterde styling */}
            <div className="text-center lg:text-left mb-10">
              <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl lg:text-6xl tracking-wide mb-4 text-[#333] relative inline-block">
                De Verzetswijk
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-[#ff6b00] transform -skew-x-12"></div>
              </h2>
              <p className="text-gray-500 text-lg max-w-xl mt-4">
                Een moderne wijk in Almere met een bijzondere historische verbinding
              </p>
            </div>
            
            {/* Moderne contentvak met schaduweffecten en interactieve hover */}
            <div className="relative bg-white mb-8 p-8 rounded-xl shadow-xl border border-gray-100 transform transition-all duration-500 hover:shadow-2xl">
              {/* Subtiel patroon voor moderne uitstraling */}
              <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMSIgZmlsbD0iIzAwMCIvPjwvc3ZnPg==')] rounded-xl pointer-events-none"></div>
              
              <div className="font-sans leading-relaxed text-gray-700 space-y-6 relative z-10">
                <p className="text-lg font-medium">
                  In januari 1992 ontvangt de gemeente Almere een brief van het Rijksinstituut voor Oorlogsdocumentatie (RIOD, het huidige NIOD).
                  In die brief staan dertig namen van verzetsmensen naar wie een straat zou kunnen worden vernoemd in de nog te bouwen Verzetswijk.
                </p>
                
                {/* Stijlvolle quote box */}
                <div className="border-l-4 border-[#ff6b00] pl-6 my-8 bg-gradient-to-r from-orange-50 to-transparent py-4 rounded-r transform hover:scale-[1.01] transition-transform">
                  <p className="italic text-gray-700 font-medium">De Verzetswijk heeft 27 straten, vier paden, een park en het Nationaal verzetsmonument met de naam Het Bos der Onverzettelijken.</p>
                </div>
                
                <p className="text-base font-medium">
                  Een wijk met straatnamen van verzetsstrijders die nooit in Almere zijn geweest, omdat de stad simpelweg tijdens de Tweede Wereldoorlog 
                  niet bestond; het was nog water in die tijd. En toch is er een wijk, een bos en een park dat herinnert aan die periode.
                </p>
                
                <p className="text-base font-medium">
                  Uiteindelijk zijn vijftien van de voorgestelde namen gebruikt, met een focus op dragers van het Verzetskruis 1940-1945 - 
                  de hoogste Nederlandse onderscheiding voor verzetsmensen, toegekend aan overleden verzetsstrijders.
                </p>
              </div>
            </div>
            
            {/* Moderne factbox met verbeterde styling */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 p-6 rounded-xl shadow-lg border border-blue-100">
              <h3 className="font-['Bebas_Neue'] text-2xl mb-3 text-blue-800 flex items-center">
                <span className="relative z-10">Wist u dat?</span>
                <div className="w-2 h-2 rounded-full bg-[#ff6b00] ml-2"></div>
              </h3>
              <p className="text-gray-700 font-sans leading-relaxed text-base font-medium">
                De langste straat in de Verzetswijk is de Kapitein de Langestraat - een frivoliteit van de leden van de Naamgevingscommissie. 
                Ook de ligging van de Oltman Thomsenstraat is geen toeval. De straat ligt parallel aan het spoor en Oltman Thomsen zat in het spoorwegverzet.
              </p>
            </div>
          </motion.div>
          
          {/* Image section with modern styling */}
          <motion.div 
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Moderne foto met elegante schaduweffecten */}
            <div className="relative bg-white shadow-2xl rounded-xl p-4 max-w-lg mx-auto overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              {/* Stijlvolle fotocontainer met subtiele schaduw */}
              <div className="relative overflow-hidden rounded-lg space-y-4">
                <div className="relative">
                  <img 
                    src={verzetswijk} 
                    alt="Gezichten van de verzetshelden" 
                    className="w-full h-auto hover:brightness-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-50"></div>
                </div>
                <div className="relative">
                  <img 
                    src="/verzetswijk-luchtfoto-nieuw.jpg" 
                    alt="Moderne luchtfoto van de Verzetswijk in Almere" 
                    className="w-full h-auto hover:brightness-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-50"></div>
                </div>
              </div>
              
              {/* Moderne onderschrift met verbeterde typografie */}
              <div className="py-4 px-2 text-center">
                <p className="text-gray-600 text-sm font-sans tracking-wide">
                  <span className="font-medium">Een deel van de verzetshelden</span> van de Verzetswijk in Almere
                </p>
              </div>
            </div>
            
            {/* Modern informatievak met verbeterde stijling */}
            <div className="mt-8 bg-white p-6 border border-gray-100 rounded-xl shadow-lg max-w-md mx-auto relative transform transition-all duration-500 hover:shadow-xl">
              {/* Stijlvoller label */}
              <div className="absolute -top-3 left-6 px-3 py-1 bg-white text-[#ff6b00] text-xs uppercase tracking-wider shadow-md border border-orange-200 rounded-full">
                <span className="font-semibold">Bijzonder</span>
              </div>
              
              {/* Verbeterde tekstopmaak met quotes */}
              <div className="pt-4 relative">
                <span className="absolute -left-1 -top-1 text-5xl text-[#ff6b00]/20 font-serif">"</span>
                <p className="text-gray-700 text-base font-sans leading-relaxed pl-5 relative z-10">
                  Als enige wijk in Almere krijgt de Verzetswijk bijschriften bij de namen, zodat men weet wat de persoon voor het verzet heeft betekend 
                  of waar de andere namen voor staan. Dit op nadrukkelijk verzoek van de Almeerse politiek en de Naamgevingscommissie.
                </p>
                <span className="absolute -right-1 -bottom-3 text-5xl text-[#ff6b00]/20 font-serif">"</span>
              </div>
              
              {/* Stijlvolle bronvermelding */}
              <div className="flex justify-end mt-5">
                <div className="rounded-full bg-blue-50 px-4 py-2 text-blue-600 text-xs font-medium tracking-wider border border-blue-100 shadow-sm">
                  ALMERE ARCHIEF
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}