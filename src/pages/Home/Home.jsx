'use client';

import React from 'react';
import Hero from '../../components/Hero/Hero';
import ServiceTimesStrip from '../../components/ServiceTimesStrip/ServiceTimesStrip';
import WorshipShowcase from '../../components/WorshipShowcase/WorshipShowcase';
import Experience from '../../components/Experience/Experience';
import Connect from '../../components/Connect/Connect';
import Ministries from '../../components/Ministries/Ministries';
import GetInvolved from '../../components/GetInvolved/GetInvolved';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <Hero />
      <ServiceTimesStrip />
      <Experience />
      <WorshipShowcase />
      <Connect />
      <Ministries />
      <GetInvolved />
    </div>
  );
}

export default Home;
