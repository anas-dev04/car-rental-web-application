import AboutSection from "../components/about/AboutSection";
import MissionVisionSection from "../components/about/MissionVisionSection";
import HowItWorksSection from "../components/about/HowItWorksSection";
import LocationMapSection from "../components/about/LocationMapSection";

export default function About() {
  return (
    <div>
      <AboutSection />
      <MissionVisionSection />
      <HowItWorksSection />
      <LocationMapSection />
    </div>
  );
}
