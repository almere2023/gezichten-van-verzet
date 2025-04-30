import { Link } from 'wouter';
import { Facebook, Instagram, Twitter, Youtube, Radio, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[hsl(var(--memorial-blue-900))] text-white py-8 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 mr-3 flex items-center justify-center bg-[hsl(var(--memorial-orange-500))] rounded-full">
                <Radio className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-serif font-bold">Gezichten van Verzet</h2>
            </div>
            <p className="text-[hsl(var(--memorial-grey-300))] mb-4">
              Een interactieve podcastervaring die de persoonlijke verhalen van het Nederlandse verzet tijdens de Tweede Wereldoorlog vertelt.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-medium text-lg mb-4">Navigatie</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/#verhalen">
                  <span className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200 cursor-pointer">Verhalen</span>
                </Link>
              </li>
              <li>
                <Link href="/#tijdlijn">
                  <span className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200 cursor-pointer">Tijdlijn</span>
                </Link>
              </li>
              <li>
                <Link href="/#herdenking">
                  <span className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200 cursor-pointer">Herinneringsmuur</span>
                </Link>
              </li>
              <li>
                <Link href="/#over">
                  <span className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200 cursor-pointer">Over ons</span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-lg mb-4">Externe Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://www.4en5mei.nl" target="_blank" rel="noopener noreferrer" className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200 flex items-center">
                  <span>Nationaal Comité 4 en 5 mei</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>
                <a href="https://www.verzetsmuseum.org" target="_blank" rel="noopener noreferrer" className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200 flex items-center">
                  <span>Verzetsmuseum</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>
                <a href="https://www.niod.nl" target="_blank" rel="noopener noreferrer" className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200 flex items-center">
                  <span>NIOD</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>
                <a href="https://open.spotify.com" target="_blank" rel="noopener noreferrer" className="text-[hsl(var(--memorial-grey-300))] hover:text-white transition-colors duration-200 flex items-center">
                  <span>Podcast op Spotify</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-[hsl(var(--memorial-blue-800))] flex flex-col md:flex-row justify-between items-center">
          <div className="text-[hsl(var(--memorial-grey-400))] text-sm mb-4 md:mb-0">
            © 2023 Gezichten van Verzet. Alle rechten voorbehouden.
          </div>
          <div className="flex space-x-4 text-sm text-[hsl(var(--memorial-grey-400))]">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacybeleid</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Gebruiksvoorwaarden</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Toegankelijkheid</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
