import { Nav, Hero, Projects, Principles, Stack, Contact, Footer } from './components/sections';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Principles />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
