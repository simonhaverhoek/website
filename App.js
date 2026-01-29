import { Routes, Route, Link } from "react-router-dom";
import Pagina2 from "./pagina-2";
import Pagina3 from "./pagina-3";
import Pagina4 from "./pagina-4";

import "./App.css";



function App() {
  return (
    <>
      {/* MENU */}
      <nav className="menu">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cv">CV</Link></li>
          <li><Link to="/socials">Socials</Link></li>
          <li><Link to="/over-mij">Over mezelf</Link></li>

        </ul>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <header className="App-header">
              <h1 className="color-change">Welkom</h1>
              <p>
                    Op deze website vind je mijn CV, socials en andere informatie
        die belangrijk kan zijn.
              </p>
            </header>
          }
        />

        <Route path="/cv" element={<Pagina2 />} />
        <Route path="/socials" element={<Pagina3 />} />
        <Route path="/over-mij" element={<Pagina4 />} />

      </Routes>
    </>
  );
}

export default App;
