import { Hero } from "@/components/tandoori/Hero";
import { FeaturedDishes } from "@/components/tandoori/FeaturedDishes";
import { FlavorStory } from "@/components/tandoori/FlavorStory";
import { LocationBand } from "@/components/tandoori/LocationBand";
import { Reviews } from "@/components/tandoori/Reviews";
import { CommonQuestions } from "@/components/tandoori/CommonQuestions";
import { FinalCTA } from "@/components/tandoori/FinalCTA";

export default function TandooriHome() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
      <FlavorStory />
      <LocationBand />
      <Reviews />
      <CommonQuestions />
      <FinalCTA />
    </>
  );
}
