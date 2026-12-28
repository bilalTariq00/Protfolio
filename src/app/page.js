import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Doors from "@/components/Doors";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Timeline />
        <Work />
        <Doors />
        <Contact />
      </main>
    </div>
  );
}
