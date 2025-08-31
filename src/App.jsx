// src/App.jsx
import Home from './components/home';
import About from './components/about';
import Contact from './components/contact';

function App() {
  return (
    <div className="app-container">
      <h1>My React App</h1>
      <div className="component-grid">
        <Home />
        <About />
        <Contact />
      </div>
    </div>
  );
}

export default App;