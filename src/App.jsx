import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Products from './pages/Products/Products';
import NotFound from './pages/NotFound/NotFound';
import Sermons from './pages/Sermons/Sermons';
import Giving from './pages/Giving/Giving';
import Groups from './pages/Groups/Groups';
import Events from './pages/Events/Events';
import SermonDetail from './pages/Sermons/SermonDetail';
import EventDetail from './pages/Events/EventDetail';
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
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
