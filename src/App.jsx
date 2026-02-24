import './App.css';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Header />
      <main>
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <p>&copy; 2024 Ela Seyit Ali. Tüm hakları saklıdır.</p>
        <div className="socials">
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
          <a href="#">Twitter</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
