import { Hero } from "../components/sections/Hero/Hero";
import { CTA1 } from "../components/sections/CTA1/CTA1";
import { Benefits } from "../components/sections/Benefits/Benefits";
import { Reviews } from "../components/sections/Reviews/Reviews";
import { Features } from "../components/sections/Features/Features";
import { Services } from "../components/sections/Services/Services";
import { CTA2 } from "../components/sections/CTA2/CTA2";

export function HomePage() {
  return (
    <>
      <Hero />
      <CTA1 />
      <Benefits />
      <Reviews />
      <Features />
      <Services />
      <CTA2 />
    </>
  );
}
