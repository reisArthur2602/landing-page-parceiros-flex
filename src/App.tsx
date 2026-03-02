import { Categories } from "./components/categories";
import { CTA } from "./components/CTA";
import { Depoiments } from "./components/depoiments";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { Partners } from "./components/paterns";

import { ValueProposition } from "./components/value-proposition";

const App = () => {
  return (
    <main className="min-h-dvh flex flex-col">
      <Header />
      <Hero />
      <Categories />
      <Partners />
      <ValueProposition />
      <Depoiments />
      <CTA />
      <Footer />
    </main>
  );
};

export default App;
