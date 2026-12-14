import Hero from "@/components/Homehero";
import EventInfoSection from "@/components/event-info-section";
import Timer from "@/components/timer";
import HomeClient from "./home-client";
import HomeRegistration from "@/components/HomeRegistration";

export default function Home() {
  return (
    <main>
      <div className="relative">
        <Hero />
        <Timer />
      </div>

      <EventInfoSection />
      <HomeRegistration />


      {/* Everything heavy loads in client */}
      <HomeClient />
      
    </main>
  );
}
