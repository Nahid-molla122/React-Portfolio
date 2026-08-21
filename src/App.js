import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import EducationExpertise from './components/EducationExpertise';
import TestimonialSlider from './components/TestimonialSlider';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

function App() {
  return (
    <>
    <Navbar title="Portfolio"></Navbar>
    <Hero></Hero>
    <About></About>
    <Skills></Skills>
    <EducationExpertise></EducationExpertise>
    <TestimonialSlider></TestimonialSlider>
    <Portfolio></Portfolio>
    <Contact></Contact>
    </>
  );
}

export default App;
