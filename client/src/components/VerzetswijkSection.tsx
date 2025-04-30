import { motion } from 'framer-motion';
import verzetswijk from '../assets/verzetswijk-luchtfoto.jpg';

// Importeren van oud papier textuur als achtergrond
export default function VerzetswijkSection() {
  return (
    <section className="py-16 relative bg-[#121212] text-[#e0d9c5] overflow-hidden">
      {/* Film grain effect voor vintage look */}
      <div className="absolute inset-0 z-[1] opacity-40 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]"></div>
      
      {/* Subtle paper texture */}
      <div className="absolute inset-0 z-[1] opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
      
      {/* Vintage film scratches and dust effect */}
      <div className="absolute inset-0 z-[2] opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJhIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIuNSIvPjxmZVR1cmJ1bGVuY2UgYmFzZUZyZXF1ZW5jeT0iLjAyIiBudW1PY3RhdmVzPSIyIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVCbGVuZCBpbjI9IlNvdXJjZUdyYXBoaWMiIG1vZGU9ImxpZ2h0ZW4iLz48L2ZpbHRlcj48cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjUiIGQ9Ik0wIDBoMjAwTTAgNWgyMDBNMCAxMGgyMDBNMCAxNWgyMDBNMCAyMGgyMDBNMCAyNWgyMDBNMCAzMGgyMDBNMCAzNWgyMDBNMCA0MGgyMDBNMCA0NWgyMDBNMCA1MGgyMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjEiIHRyYW5zZm9ybT0icm90YXRlKDkwIDEwMCAyNTApIi8+PC9zdmc+')]"></div>
      
      {/* Light effects */}
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#ff6b00] opacity-5 blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#3a3a3a] opacity-10 blur-3xl"></div>
      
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
              <h2 className="font-['Bebas_Neue'] text-3xl md:text-4xl lg:text-5xl tracking-wide mb-4 text-[#e0d9c5] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                De Verzetswijk
              </h2>
              <div className="w-24 h-1 bg-[#ff6b00] mb-6 lg:mx-0 mx-auto"></div>
            </div>
            
            {/* Content box with vintage paper styling */}
            <div className="relative border border-[#3d3d3d] bg-[#1a1a1a] mb-6 p-6 shadow-lg">
              {/* Paper texture overlay */}
              <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4yIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIiB0eXBlPSJmcmFjdGFsTm9pc2UiLz48ZmVEaWZmdXNlTGlnaHRpbmcgbGlnaHRpbmctY29sb3I9IiNmZmYiIHJlc3VsdD0iZGlmZnVzZSIgc3VyZmFjZVNjYWxlPSIxIj48ZmVEaXN0YW50TGlnaHQgYXppbXV0aD0iNDUiIGVsZXZhdGlvbj0iMzUiLz48L2ZlRGlmZnVzZUxpZ2h0aW5nPjxmZUNvbXBvc2l0ZSBpbj0iZGlmZnVzZSIgaW4yPSJTb3VyY2VHcmFwaGljIiBrMT0iMSIgazI9IjAiIGszPSIwIiBrND0iMCIgb3BlcmF0b3I9ImFyaXRobWV0aWMiIHJlc3VsdD0iY29tcG9zaXRlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMSIvPjwvc3ZnPg==')]"></div>
              
              {/* Classification stamp */}
              <div className="absolute top-3 right-3 rotate-12 z-20 opacity-70">
                <div className="border-2 border-[#ff6b00]/40 bg-[#121212] rounded-sm px-3 py-2">
                  <div className="stamp text-[#e0d9c5] text-center font-['Courier_New'] tracking-wider text-xs font-bold">
                    1940-1945
                  </div>
                </div>
              </div>
              
              <div className="font-['Courier_New'] leading-relaxed text-[#e0d9c5]/90 space-y-4 relative z-10">
                <p className="typewriter mb-4 max-w-[90%]">
                  In januari 1992 ontvangt de gemeente Almere een brief van het Rijksinstituut voor Oorlogsdocumentatie.
                </p>
                <p>
                  In die brief staan dertig namen van verzetsmensen naar wie een straat naar zou kunnen worden vernoemd in de nog te bouwen Verzetswijk.
                </p>
                
                <div className="border-l-4 border-[#ff6b00] pl-4 italic my-6">
                  <p>De Verzetswijk heeft 27 straten, vier paden, een park en het Nationaal verzetsmonument met de naam Het Bos der Onverzettelijken.</p>
                </div>
                
                <p>
                  Een wijk met straatnamen van verzetsstrijders die nooit in Almere zijn geweest, omdat de stad simpelweg tijdens de Tweede Wereldoorlog 
                  niet bestond; het was nog water in die tijd. En toch is er een wijk, een bos en een park dat herinnert aan die periode.
                </p>
                
                <div className="flex items-center justify-start gap-2 my-4">
                  <span className="inline-block w-2 h-2 bg-[#ff6b00] rounded-full animate-morse"></span>
                  <p className="text-sm text-[#e0d9c5]/70 uppercase tracking-widest">Historisch document</p>
                </div>
                
                <p>
                  Uiteindelijk zijn vijftien van de voorgestelde namen gebruikt, met een focus op dragers van het Verzetskruis 1940-1945 - 
                  de hoogste Nederlandse onderscheiding voor verzetsmensen, toegekend aan overleden verzetsstrijders.
                </p>
              </div>
            </div>
            
            {/* Vintage factbox */}
            <div className="bg-[#ff6b00]/10 border-2 border-dashed border-[#ff6b00]/40 p-4 relative">
              <h3 className="font-['Bebas_Neue'] text-xl mb-2 text-[#e0d9c5] tracking-wide newspaper-headline">Wist u dat?</h3>
              <p className="text-[#e0d9c5]/90 font-['Courier_New'] text-sm leading-relaxed">
                De langste straat in de Verzetswijk is de Kapitein de Langestraat - een frivoliteit van de leden van de Naamgevingscommissie. 
                Ook de ligging van de Oltman Thomsenstraat is geen toeval. De straat ligt parallel aan het spoor en Oltman Thomsen zat in het spoorwegverzet.
              </p>
            </div>
          </motion.div>
          
          {/* Image section with vintage styling */}
          <motion.div 
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Vintage photo frame */}
            <div className="relative border-8 border-[#1a1a1a] shadow-xl bg-[#121212] p-2 max-w-lg mx-auto overflow-hidden">
              {/* Corner pins */}
              <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-[#ff6b00]/40"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-[#ff6b00]/40"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-[#ff6b00]/40"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-[#ff6b00]/40"></div>
              
              {/* Photo and overlay effects */}
              <div className="relative overflow-hidden">
                <img 
                  src={verzetswijk} 
                  alt="Luchtfoto van de Verzetswijk in Almere" 
                  className="w-full h-auto grayscale contrast-125 brightness-90 sepia-[0.15]"
                />
                
                {/* Scratched film overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii4wNSIgbnVtT2N0YXZlcz0iMiIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjUwMCIgaGVpZ2h0PSI1MDAiIGZpbGw9Im5vbmUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] mix-blend-soft-light opacity-40"></div>
                
                {/* Vignette effect */}
                <div className="absolute inset-0 box-border bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.7)_70%)] opacity-70"></div>
              </div>
              
              {/* Photo caption */}
              <div className="bg-[#1a1a1a] py-3 px-4 text-center">
                <p className="text-[#e0d9c5]/80 text-sm font-['Courier_New'] italic">Luchtfoto van de Verzetswijk in Almere, ca. 1995</p>
              </div>
            </div>
            
            {/* Archived document style annotation */}
            <div className="mt-6 bg-[#1a1a1a] p-4 border border-[#3d3d3d] max-w-md mx-auto relative">
              <div className="absolute -top-3 left-4 px-2 bg-[#121212] text-[#ff6b00] text-xs font-['Courier_New'] uppercase tracking-wider shadow-md">
                <span className="relative">
                  <span className="absolute -top-8 -right-8 rotate-[-20deg] border-2 border-[#ff6b00] text-[#ff6b00] px-1 py-0 text-[10px] font-bold opacity-80">VERBODEN</span>
                  Geclassificeerd
                </span>
              </div>
              <p className="text-[#e0d9c5]/80 text-sm font-['Courier_New'] leading-relaxed">
                "Als enige wijk in Almere krijgt de Verzetswijk bijschriften bij de namen, zodat men weet wat de persoon voor het verzet heeft betekend 
                of waar de andere namen voor staan. Dit op nadrukkelijk verzoek van de Almeerse politiek en de Naamgevingscommissie."
              </p>
              <div className="flex justify-end mt-2">
                <div className="radio-waves">
                  <div className="w-16 h-16 rounded-full border-2 border-[#ff6b00]/40 flex items-center justify-center rotate-12 opacity-60">
                    <span className="text-[#ff6b00] text-xs font-['Courier_New']">ARCHIEF</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Film frame flicker effect met juiste z-index */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none z-[5] film-flicker"
        animate={{ opacity: [0, 0.02, 0, 0.01, 0] }}
        transition={{ repeat: Infinity, duration: 10, times: [0, 0.2, 0.3, 0.35, 0.4] }}
      />
    </section>
  );
}