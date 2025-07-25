import Architecture from "@/components/home/Architecture";
import CallToAction from "@/components/home/CallToAction";
import Hero from "@/components/home/Hero";
import ProblemStatement from "@/components/home/ProblemStatement";
import Solution from "@/components/home/Solution";
import Navbar from "@/components/common/Navbar";
import React from "react";
// import Footer from "@/components/common/Footer";
export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <ProblemStatement />
      <Solution />
      <Architecture />
      <CallToAction />
      {/* <Footer /> */}
    </div>
  );
}
