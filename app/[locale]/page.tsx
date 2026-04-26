import { getProjects } from "@/lib/projects";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const projects = getProjects(locale as "fr" | "en");

  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Gallery projects={projects} />
      <About />
      <Contact />
    </main>
  );
}
