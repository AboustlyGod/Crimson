"use client";

import React from "react";
import Hero from "./Hero";
import Philosophy from "./Philosophy";
import Experience from "./Experience";
import Membership from "./Membership";

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Philosophy />
      <Experience />
      <Membership />
    </>
  );
};

export default Home;
