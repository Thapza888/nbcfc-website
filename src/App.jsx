import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './views/Home/Home';
import About from './views/About/About';
import NotFound from './views/NotFound/NotFound';
import Sermons from './views/Sermons/Sermons';
import Giving from './views/Giving/Giving';
import Groups from './views/Groups/Groups';
import Events from './views/Events/Events';
import SermonDetail from './views/Sermons/SermonDetail';
import EventDetail from './views/Events/EventDetail';
import Youth from './views/Youth/Youth';
import NextSteps from './views/NextSteps/NextSteps';
import SBI from './views/SBI/SBI';
import Pastors from './views/Pastors/Pastors';
import OurStory from './views/OurStory/OurStory';
import Kids from './views/Kids/Kids';
import Worship from './views/Worship/Worship';
import Baptism from './views/Baptism/Baptism';
import Contact from './views/Contact/Contact';
import NewBuilding from './views/NewBuilding/NewBuilding';
import Header from './components/Common/Header/Header';
import Footer from './components/Common/Footer/Footer';
import './styles/global.css';
import { Helmet, HelmetProvider } from 'react-helmet-async';

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>NBCFC</title>
        <meta name="description" content="NBCFC – sermons, streaming, locations, giving, groups, events, and more." />
      </Helmet>
      <Router>
        <div className="app">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/sermons" element={<Sermons />} />
            <Route path="/sermons/:id" element={<SermonDetail />} />
            <Route path="/giving" element={<Giving />} />
            <Route path="/groups" element={<Groups />} />
            <Route path="/small-groups" element={<Groups />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/youth" element={<Youth />} />
            <Route path="/growth-track" element={<NextSteps />} />
            <Route path="/supernatural-bible-institute" element={<SBI />} />
            <Route path="/about/pastors" element={<Pastors />} />
            <Route path="/about/story" element={<OurStory />} />
            <Route path="/kids" element={<Kids />} />
            <Route path="/worship" element={<Worship />} />
            <Route path="/baptism" element={<Baptism />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/new-building-project" element={<NewBuilding />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
