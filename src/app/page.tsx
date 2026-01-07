import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import HomeSection from "@/sections/HomeSection";
import AboutSection from "@/sections/AboutSection";
import ServicesProvided from "@/sections/servicesprovided";
import ServicesSection from "@/sections/ServicesSection";
import OurTeam from "@/sections/OurTeam";

export default function Home() {
	return (
		<div className="min-h-screen bg-zinc-50 dark:bg-black">
			<NavBar />

			<HomeSection />
			<AboutSection />
			<ServicesProvided />
			<ServicesSection />
			<OurTeam />
			<Footer />
		</div>
	);
}
