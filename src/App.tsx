import PageChrome from "./components/PageChrome";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import type { ProjectPreviews } from "./components/Projects";
import Skills from "./components/Skills";

export default function App({ projectPreviews }: { projectPreviews: ProjectPreviews }) {
  return (
    <PageChrome>
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects previews={projectPreviews} />
        <Experience />
        <Skills />
      </main>
    </PageChrome>
  );
}
