import GalleryPage from './modules/GalleryPage.jsx';
import HomePage from './modules/HomePage.jsx';
import OrderPage from './modules/OrderPage.jsx';
import TopicsPage from './modules/TopicsPage.jsx';
import SongsPage from './modules/songs/SongsPage.jsx';
import SongAdd from './modules/songs/SongAdd.jsx';
import SongEdit from './modules/songs/SongEdit.jsx';
import Navigation from './modules/Navigation.jsx';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import { GiPinballFlipper } from "react-icons/gi";
import products from './data/products.js';
import React, { useState } from 'react';
import './App.css'

function App() {
  const [song, setSong] = useState([]);
  return (
    <>
      <header>
        <h1><i><GiPinballFlipper /></i>Max Riley<i><GiPinballFlipper /></i></h1>
      </header>
      <Router>
        <Navigation />
        <main>
          <section>
            <Routes>
              <Route path="/" element={<HomePage />}></Route>
              <Route path="/gallery" element={<GalleryPage />}></Route>
              <Route path="/order" element={<OrderPage products={products} />}></Route>
              <Route path="/topics" element={<TopicsPage />}></Route>
              <Route path="/songsPage" element={<SongsPage setSong={setSong} />}></Route>
              <Route path="/create" element={<SongAdd />} />
              <Route path="/update" element={<SongEdit songToEdit={song} />} />
              
            </Routes>
          </section>
        </main>
      </Router>
      <footer>
        <p>&copy; {new Date().getFullYear()} Max Riley</p>
      </footer> 
    </>
  )
}

export default App
