import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Fuel, Users, Settings, ChevronLeft, ChevronRight } from "lucide-react";
import { carsData, Car } from "../../data/carsData";
import { useLanguage } from "../../contexts/LanguageContext";

interface CarSelectionGridProps {
  onSelectCar: (car: Car) => void;
}


function MiniSlider({ images, alt }: { images: string[]; alt: string }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = () => setCurrent((c) => (c + 1) % images.length);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 3500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const resetTimer = (fn: () => void) => {
    if (timerRef.current) clearInterval(timerRef.current);
    fn();
    timerRef.current = setInterval(next, 3500);
  };

  return (
    <div className="relative h-40 overflow-hidden rounded-lg mb-4 group">
      {images.map((src, i) => (
        <div key={i} className="absolute inset-0 transition-opacity duration-500" style={{ opacity: i === current ? 1 : 0 }}>
          <ImageWithFallback src={src} alt={`${alt} ${i + 1}`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      ))}
      <button onClick={(e) => { e.stopPropagation(); resetTimer(prev); }} className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-1.5 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100" type="button">
        <ChevronLeft className="w-4 h-4 text-gray-800" />
      </button>
      <button onClick={(e) => { e.stopPropagation(); resetTimer(next); }} className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-1.5 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100" type="button">
        <ChevronRight className="w-4 h-4 text-gray-800" />
      </button>
      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 z-10">
        {images.map((_, i) => (
          <button key={i} type="button" onClick={(e) => { e.stopPropagation(); resetTimer(() => setCurrent(i)); }} className="w-1.5 h-1.5 rounded-full transition-all" style={{ background: i === current ? "#fff" : "rgba(255,255,255,0.5)" }} />
        ))}
      </div>
    </div>
  );
}

export default function CarSelectionGrid({ onSelectCar }: CarSelectionGridProps) {
  const { t } = useLanguage();

  const sortedCars = [...carsData].sort((a, b) => {
    const brandCmp = a.brand.localeCompare(b.brand, "fr");
    return brandCmp !== 0 ? brandCmp : a.model.localeCompare(b.model, "fr");
  });

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("res", "selectTitle")}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sortedCars.map((car) => (
          <div key={car.id} className="border rounded-lg p-4 hover:border-blue-600 transition-colors">
            <MiniSlider images={car.images} alt={`${car.brand} ${car.model}`} />
            <h3 className="text-xl font-bold mb-2">{car.brand} {car.model}</h3>
            <div className="space-y-1 mb-4 text-sm text-gray-600">
              <div className="flex items-center gap-2"><Fuel className="w-4 h-4" />{car.fuel}</div>
              <div className="flex items-center gap-2"><Settings className="w-4 h-4" />{car.transmission}</div>
              <div className="flex items-center gap-2"><Users className="w-4 h-4" />{car.seats} {t("carCard", "seats")}</div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-blue-600">{car.price} DH{t("carCard", "perDay")}</span>
              <button onClick={() => onSelectCar(car)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                {t("res", "selectBtn")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
