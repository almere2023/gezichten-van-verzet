import { motion } from 'framer-motion';
import { Location } from '@shared/schema';

interface NetherlandsProps {
  locations: Location[];
  activeLocation: string | null;
  setActiveLocation: (locationId: string | null) => void;
}

export default function Netherlands({ locations, activeLocation, setActiveLocation }: NetherlandsProps) {
  const mapPoints = [
    { id: 'amsterdam', cx: 150, cy: 150 },
    { id: 'rotterdam', cx: 250, cy: 200 },
    { id: 'nijmegen', cx: 300, cy: 300 },
    { id: 'eindhoven', cx: 200, cy: 350 },
    { id: 'utrecht', cx: 200, cy: 220 }
  ];

  return (
    <svg viewBox="0 0 500 500" className="w-full h-full max-w-3xl">
      {/* Simplified Netherlands map outline */}
      <path
        d="M200,100 C230,80 270,90 300,100 C340,110 380,150 390,190 C400,230 390,280 370,320 C350,360 320,390 280,410 C240,430 190,430 150,410 C110,390 80,350 70,310 C60,270 70,220 90,180 C110,140 150,110 200,100 Z"
        fill="#E5EBF5"
        stroke="#405E98"
        strokeWidth="2"
      />
      
      {/* Interactive points */}
      {mapPoints.map((point) => (
        <motion.circle
          key={point.id}
          cx={point.cx}
          cy={point.cy}
          r={activeLocation === point.id ? 12 : 10}
          fill="#E05D2A"
          className="cursor-pointer"
          onClick={() => setActiveLocation(point.id)}
          whileHover={{ r: 15 }}
          whileTap={{ r: 8 }}
          transition={{ duration: 0.2 }}
          data-location={point.id}
        />
      ))}
    </svg>
  );
}
