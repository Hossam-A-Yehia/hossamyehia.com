import { setRequestLocale } from "next-intl/server";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Impact } from "@/components/Impact";
import { About } from "@/components/About";
import { WorkShowcase } from "@/components/WorkShowcase";
import { Shopify } from "@/components/Shopify";
import { Experience } from "@/components/Experience";
import { MobileApps } from "@/components/MobileApps";
import { SideProjects } from "@/components/SideProjects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Impact />
        <About />
        <WorkShowcase />
        <Shopify />
        <Experience />
        <MobileApps />
        <SideProjects />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
