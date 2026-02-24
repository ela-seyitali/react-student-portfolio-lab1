import './App.css';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-container">
      <a href="#main-content" className="skip-link">Ana içeriğe atla</a>
      <Navbar />
      <Header />
      <main id="main-content">
        <About />

        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <p>&copy; 2026 Ela Seyitali.</p>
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
