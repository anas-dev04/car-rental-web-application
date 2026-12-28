import HeroSection from "../components/home/HeroSection";
import ReservationForm from "../components/home/ReservationForm";
import WhyChooseUs from "../components/home/WhyChooseUs";
import PopularCarsSlider from "../components/home/PopularCarsSlider";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ReservationForm />
      <WhyChooseUs />
      <PopularCarsSlider />
    </div>
  );
}
