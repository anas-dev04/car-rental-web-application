import CarCard from "./CarCard";
import { carsData } from "../../data/carsData";

export default function CarsGrid() {
  const sortedCars = [...carsData].sort((a, b) => {
    const brandCmp = a.brand.localeCompare(b.brand, "fr");
    return brandCmp !== 0 ? brandCmp : a.model.localeCompare(b.model, "fr");
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedCars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}