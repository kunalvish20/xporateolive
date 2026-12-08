import React from 'react';
import Header from './components/Header';
import MenuScrim from './components/MenuScrim';
import MobileMenu from './components/MobileMenu';
import Hero from './components/Hero';
import BuyerJourney from './components/BuyerJourney';
import Statement from './components/Statement';
import Offer from './components/Offer';
import Services from './components/Services';
import Results from './components/Results';
import ClientLogos from './components/ClientLogos';
import BuyerTest from './components/BuyerTest';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AuditDialog from './components/AuditDialog';
import { initSiteInteractions } from './siteInteractions';

export default class App extends React.Component {
  componentDidMount() { this.dispose = initSiteInteractions(); }
  componentWillUnmount() { this.dispose?.(); }
  render() {
    return <div className="site">
      <a className="skip" href="#main">Skip to the main content</a>
      <Header/><MenuScrim/><MobileMenu/>
      <main id="main">
        <Hero/><BuyerJourney/><Statement/><Offer/><Services/><Results/><ClientLogos/><BuyerTest/><FAQ/>
      </main>
      <Footer/><AuditDialog/>
    </div>;
  }
}
