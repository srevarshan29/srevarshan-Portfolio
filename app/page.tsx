import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TechStack } from "@/components/TechStack";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { SecurityLab } from "@/components/SecurityLab";
import { Skills } from "@/components/Skills";
import { Certifications } from "@/components/Certifications";
import { CurrentFocus } from "@/components/CurrentFocus";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getPortfolioContent } from "@/lib/content/get";

export default async function Home() {
  const content = await getPortfolioContent();

  return (
    <>
      <Navbar site={content.site} />
      <main className="min-w-0 overflow-x-clip">
        <Hero hero={content.hero} site={content.site} />
        <TechStack items={content.techStack} />
        <About about={content.about} />
        <Experience items={content.experience} />
        <Projects items={content.projects} />
        <SecurityLab content={content.securityLab} />
        <Skills groups={content.skillGroups} />
        <Certifications items={content.certifications} />
        <CurrentFocus items={content.currentFocus} />
        <Contact site={content.site} contact={content.contact} />
      </main>
      <Footer site={content.site} />
    </>
  );
}
