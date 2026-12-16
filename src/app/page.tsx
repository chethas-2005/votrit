import { PageTransition } from "@/components/animations/PageTransition";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { WhyVotrit } from "@/components/sections/WhyVotrit";
import { Solutions } from "@/components/sections/Solutions";
import { Franchise } from "@/components/sections/Partnership";
import { FoundersPreview } from "@/components/sections/FoundersPreview";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <Introduction />
      <WhyVotrit />
      <Solutions />
      <Franchise />
      <FoundersPreview />
      <FinalCta />
    </PageTransition>
  );
}
