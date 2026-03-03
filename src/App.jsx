import './App.css';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Header />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer>
        <p>&copy; 2026 Ela Seyit Ali. Tüm hakları saklıdır.</p>
      </footer>
    </>
  );
}

export default App;
