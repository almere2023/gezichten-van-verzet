import { ExternalLink, Clock, MapPin } from 'lucide-react';

export default function CommemorationSection() {
  return (
    <section className="py-12 md:py-16 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">4 & 5 Mei</h2>
            <p className="section-description">
              Op 4 mei herdenken we allen – burgers en militairen – die in het Koninkrijk der Nederlanden of waar ook ter wereld zijn omgekomen sinds het uitbreken van de Tweede Wereldoorlog. Op 5 mei vieren we dat we in vrijheid leven.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="aspect-w-16 aspect-h-9 relative">
                <img 
                  src="https://images.unsplash.com/photo-1605627079912-97c3810a11a4?auto=format&fit=crop&q=80&w=500" 
                  alt="Nationale Herdenking" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="font-serif text-xl font-bold text-white">4 Mei - Nationale Herdenking</h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[hsl(var(--memorial-grey-700))] mb-4">
                  Op 4 mei herdenken we de slachtoffers van oorlogsgeweld, verzet en onderdrukking. Om 20:00 uur houden we twee minuten stilte, een moment van bezinning en respect.
                </p>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-[hsl(var(--memorial-grey-600))]" />
                  <span className="text-sm text-[hsl(var(--memorial-grey-600))]">Twee minuten stilte om 20:00 uur</span>
                </div>
                <div className="mt-4">
                  <a 
                    href="https://www.4en5mei.nl" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[hsl(var(--memorial-blue-700))] hover:text-[hsl(var(--memorial-orange-500))] flex items-center text-sm font-medium"
                  >
                    <span>Meer informatie over de Nationale Herdenking</span>
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="aspect-w-16 aspect-h-9 relative">
                <img 
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=500" 
                  alt="Bevrijdingsdag" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="font-serif text-xl font-bold text-white">5 Mei - Bevrijdingsdag</h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[hsl(var(--memorial-grey-700))] mb-4">
                  Op 5 mei vieren we de bevrijding en onze vrijheid. Met festivals, concerten en lokale evenementen staan we stil bij het belang van leven in een vrije samenleving.
                </p>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-[hsl(var(--memorial-grey-600))]" />
                  <span className="text-sm text-[hsl(var(--memorial-grey-600))]">Bevrijdingsfestivals door heel Nederland</span>
                </div>
                <div className="mt-4">
                  <a 
                    href="https://www.4en5mei.nl" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[hsl(var(--memorial-blue-700))] hover:text-[hsl(var(--memorial-orange-500))] flex items-center text-sm font-medium"
                  >
                    <span>Meer informatie over Bevrijdingsdag</span>
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-10 text-center">
            <a 
              href="https://www.4en5mei.nl" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[hsl(var(--memorial-blue-900))] hover:bg-[hsl(var(--memorial-blue-800))] text-white px-6 py-3 rounded-md font-medium transition-colors duration-200"
            >
              <span>Bezoek de website van het Nationaal Comité 4 en 5 mei</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
