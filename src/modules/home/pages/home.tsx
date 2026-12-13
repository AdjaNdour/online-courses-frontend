import HomeBenefitsSection from "../components/homeBenefitsSection";
import HomeCallToAction from "../components/homeCallToAction";
import HomeHeader from "../components/homeHeader";
import HomeHeroSection from "../components/homeHeroSection";
import HomeMissionSection from "../components/homeMissionSection";
import HomePathsSection from "../components/homePathsSection";
import HomeStepsSection from "../components/homeStepsSection";
import PageFooter from "../../../components/pageFooter";

function Home() {
  const isLoggedIn = Boolean(localStorage.getItem("access_token"));

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#171518] ">
      {!isLoggedIn && <HomeHeader />}
      <main id="accueil">
        <HomeHeroSection />
        <HomeMissionSection />
        <HomeBenefitsSection />
        <HomePathsSection />
        <HomeStepsSection />
        <HomeCallToAction />
      </main>
      <PageFooter />
    </div>
  );
}

export default Home;
