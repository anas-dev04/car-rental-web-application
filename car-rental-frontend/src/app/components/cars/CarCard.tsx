import { Fuel, Users, Settings, Eye, Briefcase } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { Car } from "../../data/carsData";

const NextArrow = ({ onClick }: { onClick?: () => void }) => (
  <button onClick={onClick} className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all hover:scale-110">
    <ChevronRight className="w-5 h-5 text-gray-800" />
  </button>
);
const PrevArrow = ({ onClick }: { onClick?: () => void }) => (
  <button onClick={onClick} className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all hover:scale-110">
    <ChevronLeft className="w-5 h-5 text-gray-800" />
  </button>
);

export default function CarCard({ car }: { car: Car }) {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const sliderSettings = {
    dots: true, infinite: true, speed: 500, slidesToShow: 1, slidesToScroll: 1,
    nextArrow: <NextArrow />, prevArrow: <PrevArrow />,
    dotsClass: "slick-dots !bottom-3",
    customPaging: () => <div className="w-2 h-2 bg-white/60 rounded-full hover:bg-white transition-all" />,
  };

  const handleReservationClick = () => {
    navigate("/");
    setTimeout(() => {
      document.getElementById("reservation-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
      <div className="relative h-56 overflow-hidden">
        <Slider {...sliderSettings}>
          {car.images.map((img, i) => (
            <div key={i} className="relative h-56">
              <ImageWithFallback src={img} alt={`${car.brand} ${car.model} - Photo ${i + 1}`} className="w-full h-56 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          ))}
        </Slider>
        <div className="absolute top-3 left-3 z-10 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
          {car.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{car.brand} {car.model}</h3>
        <p className="text-sm text-gray-500 mb-4">{t("carCard", "year")} {car.year}</p>
        <div className="grid grid-cols-2 gap-2 mb-5">
          <div className="flex items-center gap-2 text-sm text-gray-600"><Fuel className="w-4 h-4 text-blue-500" /><span>{car.fuel}</span></div>
          <div className="flex items-center gap-2 text-sm text-gray-600"><Settings className="w-4 h-4 text-blue-500" /><span>{car.transmission}</span></div>
          <div className="flex items-center gap-2 text-sm text-gray-600"><Users className="w-4 h-4 text-blue-500" /><span>{car.seats} {t("carCard", "seats")}</span></div>
          <div className="flex items-center gap-2 text-sm text-gray-600"><Briefcase className="w-4 h-4 text-blue-500" /><span>{car.luggage} bagages</span></div>
        </div>
        <div className="border-t pt-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-3xl font-bold text-blue-600">{car.price}</span>
              <span className="text-sm text-gray-600"> DH{t("carCard", "perDay")}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate(`/cars/${car.id}`)} className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
              <Eye className="w-4 h-4" />{t("carCard", "details")}
            </button>
            <button onClick={handleReservationClick} className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              {t("carCard", "rent")}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
