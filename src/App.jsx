import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import NavBar from './components/Navbar.jsx'
import TopBanner from './components/TopBanner.jsx'


export default function App() {
  return (
    <>
    <TopBanner />
      <Router>
        <NavBar />
          <Routes>
            <Route path='/' element={<Home />} />
          </Routes>
      </Router>
    </>
  )
}