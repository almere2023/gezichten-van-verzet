import { motion } from 'framer-motion';
import verzetswijk from '../assets/verzetswijk-luchtfoto.jpg';

export default function VerzetswijkSection() {
  return (
    <section className="py-16 relative bg-white text-[#333] overflow-hidden">
      {/* Modern gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white"></div>
      
      {/* Light geometric pattern */}
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCI+PHBhdGggZD0iTTAgMGg1MHY1MEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9Ii4yNSIvPjwvc3ZnPg==')]"></div>
      
      {/* Subtle accent colors */}
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-100 opacity-30 blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-orange-100 opacity-30 blur-3xl"></div>
      
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          <motion.div 
            className="w-full lg:w-1/2 mb-8 lg:mb-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center lg:text-left mb-8">
              <h2 className="font-['Bebas_Neue'] text-3xl md:text-4xl lg:text-5xl tracking-wide mb-4 text-[#333]">
                De Verzetswijk
              </h2>
              <div className="w-24 h-1 bg-[#ff6b00] mb-6 lg:mx-0 mx-auto"></div>
            </div>
            
            {/* Content box with modern styling */}
            <div className="relative bg-white mb-6 p-6 rounded-lg shadow-lg border border-gray-200">
              <div className="font-sans leading-relaxed text-gray-700 space-y-4 relative z-10">
                <p className="mb-4">
                  In januari 1992 ontvangt de gemeente Almere een brief van het Rijksinstituut voor Oorlogsdocumentatie (RIOD, het huidige NIOD).
                  In die brief staan dertig namen van verzetsmensen naar wie een straat naar zou kunnen worden vernoemd in de nog te bouwen Verzetswijk.
                </p>
                
                <div className="border-l-4 border-[#ff6b00] pl-4 italic my-6 bg-orange-50 py-3 rounded-r">
                  <p>De Verzetswijk heeft 27 straten, vier paden, een park en het Nationaal verzetsmonument met de naam Het Bos der Onverzettelijken.</p>
                </div>
                
                <p>
                  Een wijk met straatnamen van verzetsstrijders die nooit in Almere zijn geweest, omdat de stad simpelweg tijdens de Tweede Wereldoorlog 
                  niet bestond; het was nog water in die tijd. En toch is er een wijk, een bos en een park dat herinnert aan die periode.
                </p>
                
                <div className="flex items-center justify-start gap-2 my-4">
                  <span className="inline-block w-3 h-3 bg-[#ff6b00] rounded-full"></span>
                  <p className="text-sm text-gray-500 font-medium">Historisch document</p>
                </div>
                
                <p>
                  Uiteindelijk zijn vijftien van de voorgestelde namen gebruikt, met een focus op dragers van het Verzetskruis 1940-1945 - 
                  de hoogste Nederlandse onderscheiding voor verzetsmensen, toegekend aan overleden verzetsstrijders.
                </p>
              </div>
            </div>
            
            {/* Modern factbox */}
            <div className="bg-blue-50 p-4 rounded-lg shadow border border-blue-100">
              <h3 className="font-['Bebas_Neue'] text-xl mb-2 text-blue-800">Wist u dat?</h3>
              <p className="text-gray-700 font-sans text-sm leading-relaxed">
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
            {/* Modern photo frame */}
            <div className="relative bg-white shadow-xl rounded-lg p-3 max-w-lg mx-auto overflow-hidden">
              {/* Photo with modern styling */}
              <div className="relative overflow-hidden rounded-md">
                <img 
                  src={verzetswijk} 
                  alt="Luchtfoto van de Verzetswijk in Almere" 
                  className="w-full h-auto"
                />
              </div>
              
              {/* Modern caption */}
              <div className="py-3 px-2 text-center">
                <p className="text-gray-500 text-sm font-sans">Luchtfoto van de Verzetswijk in Almere, ca. 1995</p>
              </div>
            </div>
            
            {/* Modern information box */}
            <div className="mt-6 bg-white p-4 border border-gray-200 rounded-lg shadow-md max-w-md mx-auto">
              <div className="absolute -top-3 left-4 px-2 bg-white text-[#ff6b00] text-xs uppercase tracking-wider shadow-sm border border-orange-200 rounded-full">
                <span className="font-medium">Bijzonder</span>
              </div>
              <p className="text-gray-700 text-sm font-sans leading-relaxed pt-3">
                "Als enige wijk in Almere krijgt de Verzetswijk bijschriften bij de namen, zodat men weet wat de persoon voor het verzet heeft betekend 
                of waar de andere namen voor staan. Dit op nadrukkelijk verzoek van de Almeerse politiek en de Naamgevingscommissie."
              </p>
              <div className="flex justify-end mt-4">
                <div className="rounded-full bg-blue-50 p-2 text-blue-500 text-xs font-medium">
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