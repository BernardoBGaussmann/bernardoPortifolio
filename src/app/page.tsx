import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <GitHubActivity />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
