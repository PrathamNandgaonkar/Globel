import React from 'react';
import HeroSpotlight from '../components/HeroSpotlight';
import Roadmap from '../components/Roadmap';
import Quiz from '../components/Quiz';
import CountryGrid from '../components/CountryGrid';

const Home = () => {
  return (
    <>
      <HeroSpotlight />
      <Roadmap />
      <Quiz />
      <CountryGrid />
    </>
  );
};

export default Home;
