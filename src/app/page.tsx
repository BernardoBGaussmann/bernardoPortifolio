import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { getMockGitHubActivity } from "@/data/portfolio";
import { getGitHubActivity } from "@/lib/github";

export default async function HomePage() {
  const activity = (await getGitHubActivity()) ?? getMockGitHubActivity();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <GitHubActivity activity={activity} />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer isMock={activity.isMock} />
    </>
  );
}
