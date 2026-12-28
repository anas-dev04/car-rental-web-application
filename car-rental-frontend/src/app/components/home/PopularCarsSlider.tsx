import { ImageWithFallback } from "../figma/ImageWithFallback";
import { carsData } from "../../data/carsData";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { useLanguage } from "../../contexts/LanguageContext";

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

function CarCard({ car }: { car: typeof carsData[0] }) {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const sliderSettings = {
    dots: true, infinite: true, speed: 500, slidesToShow: 1, slidesToScroll: 1,
    nextArrow: <NextArrow />, prevArrow: <PrevArrow />,
    dotsClass: "slick-dots !bottom-3",
    customPaging: () => <div className="w-2 h-2 bg-white/60 rounded-full hover:bg-white transition-all" />,
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden">
      <div className="relative h-64 overflow-hidden">
        <Slider {...sliderSettings}>
          {car.images.map((img, i) => (
            <div key={i} className="relative h-64">
              <ImageWithFallback src={img} alt={`${car.brand} ${car.model} - ${i + 1}`} className="w-full h-64 object-cover" />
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
        <div className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-3">{car.year}</div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">{car.shortDescription}</p>
        <div className="flex items-center gap-4 mb-5 text-xs text-gray-500">
          {[car.fuel, car.transmission, `${car.seats} ${t("carCard", "seats")}`].map((feat, i) => (
            <span key={i} className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />{feat}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 mb-1">{t("popularCars", "priceDay")}</p>
            <p className="text-3xl font-bold text-gray-900">
              {car.price}<span className="text-base text-gray-500 font-normal"> DH{t("popularCars", "perDay")}</span>
            </p>
          </div>
          <button onClick={() => navigate("/cars")} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all hover:scale-105 shadow-lg">
            {t("popularCars", "book")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PopularCarsSlider() {
  const { t } = useLanguage();

  // Derive popular cars by popularityRank — same catalog, no duplication
  const popularCars = [...carsData]
    .sort((a, b) => a.popularityRank - b.popularityRank)
    .slice(0, 3);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t("popularCars", "title")}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t("popularCars", "subtitle")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularCars.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
        <div className="text-center mt-12">
          <a href="/cars" className="inline-block bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition-all hover:scale-105 shadow-lg">
            {t("popularCars", "viewAll")}
          </a>
        </div>
      </div>
    </section>
  );
}
