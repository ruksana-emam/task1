

import './App.css'
import {Route,Routes} from 'react-router-dom'
import About from "./pages/About"
import Features from "./pages/Features"
import Home from "./pages/Home"
import Start from "./pages/Start"
import Working from "./pages/Working"
import Header from './components/Header'



function App() {
  

  return (
    <>
      <Header/>
      <footer/>
      <Routes>
        <Route path="/About" elements={<About/>} /> 
        <Route path="/Features" elements={<Features/>} />
        <Route path="/Home" elements={<Home/>} />
        <Route path="/Start" elements={<Start/>} />
        <Route path="/Working" elements={<Working/>} />
      </Routes>
    </>
  )
}

export default App
