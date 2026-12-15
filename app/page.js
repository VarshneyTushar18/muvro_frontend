/*
  Project: Muvro
  Page: Home

  Author: Tech2Globe Web Solutions
  Creation Date: 2025-AUG-29
  Last Modified Date: 2025-AUG-29
  Version: 1.0
*/

import Newsletter from "./components/layout/footer/Newsletter";
import AboutUs from "./ui/home/AboutUs/AboutUs";
import BlogsSection from "./ui/home/BlogsSlider/BlogsSection";
import CaseStudyTestimonial from "./ui/home/CaseStudyTestimonial/CaseStudyTestimonial";
import Certifications from "./ui/home/Certifications/Certifications";
import ClientsSection from "./ui/home/Clients/ClientsSection";
import EventsSection from "./ui/home/events/EventsSection";
import HeroBanner from "./ui/home/HeroBanner/HeroBanner";
import IndustriesSection from "./ui/home/Industries/IndustriesSection";
import OurTeamSection from "./ui/home/OurTeam/OurTeamSection";
import ProductsSection from "./ui/home/products/ProductsSection";
import ServicesSection from "./ui/home/Services/ServicesSection";
import ServicesSection2 from "./ui/home/Services2/ServicesSection";
import Statistics from "./ui/home/Statistics/Statistics";

async function getSolutions() {
  try {
    const res = await fetch(
      `${process.env.STRAPI_BACKEND_BASE_URL}/solution-page?populate=*`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      console.error("Home solutions fetch failed:", res.status);
      return [];
    }

    const data = await res.json();
    return data?.data?.solution || [];
  } catch (error) {
    console.error("Home solutions fetch error:", error);
    return [];
  }
}

async function getTeamMembers() {
  try {
    if (!process.env.STRAPI_BACKEND_BASE_URL) {
      return [];
    }

    const assetsBase = (process.env.STRAPI_ASSETS_BASE_URL || "").replace(/\/$/, "");
    const res = await fetch(
      `${process.env.STRAPI_BACKEND_BASE_URL}/team-members?populate=*&sort[0]=id:asc&pagination[pageSize]=100`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      console.error("Home team members fetch failed:", res.status);
      return [];
    }

    const data = await res.json();
    const rows = data?.data || [];

    return rows
      .map((member) => {
        const name = member.name || "";
        const mediaUrl = member.image?.url
          ? member.image.url.startsWith("http")
            ? member.image.url
            : `${assetsBase}${member.image.url}`
          : "";

        if (!name) return null;

        return {
          id: member.documentId || member.id,
          name,
          role: member.designation || "",
          image: mediaUrl || "/images/not_found.png",
        };
      })
      .filter(Boolean);
  } catch (error) {
    console.error("Home team members fetch error:", error);
    return [];
  }
}

export default async function Home() {
  const [solutions, teamMembers] = await Promise.all([
    getSolutions(),
    getTeamMembers(),
  ]);

  return (
    <>
      <HeroBanner />
      <AboutUs />
      <Statistics />
      {/* <ServicesSection /> */}
      <ServicesSection2 solutions={solutions} />
      <ProductsSection />
      <IndustriesSection />
      <ClientsSection />
      <CaseStudyTestimonial />
      {/* <BlogsSection /> */}
      <EventsSection />
      <Certifications />
      <OurTeamSection members={teamMembers} />
      <Newsletter heading="Stay updated with the latest insights and announcements from Muvro" />
    </>
  );
}
