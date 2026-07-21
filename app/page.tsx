import TopBar from "@/components/TopBar";
import HeaderBanner from "@/components/HeaderBanner";
import Hero from "@/components/Hero";
import GradStrip from "@/components/GradStrip";
import PathStats from "@/components/PathStats";
import LogoScroll from "@/components/LogoScroll";
import AboutCopy from "@/components/AboutCopy";
import VideoBlock from "@/components/VideoBlock";
import CompareTable from "@/components/CompareTable";
import Plans from "@/components/Plans";
import Reviews from "@/components/Reviews";
import Stories from "@/components/Stories";
import NewsSection from "@/components/NewsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import ParentReviews from "@/components/ParentReviews";

export default function Home() {
  return (
    <main>
      <TopBar />
      <HeaderBanner />
      <Hero />
      <GradStrip />
      <PathStats />
      <LogoScroll />
      <AboutCopy />
      <VideoBlock />
      <CompareTable />
      <Plans />
      <Reviews />
      <ParentReviews/>
      <Stories />
      <NewsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
