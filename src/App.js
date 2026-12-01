import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";

import "./index.css";

function App() {
  return (
    <BrowserRouter>

      <div className="app">

        <Header />

        <main>
          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/home" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/services" element={<Services />} />

            <Route path="/contact" element={<Contact />} />

            <Route
              path="*"
              element={
                <div className="container" style={{ padding: "100px 0", textAlign: "center" }}>
                  <h1>404 - Page Not Found</h1>
                  <p>Sorry, this page does not exist.</p>
                </div>
              }
            />

          </Routes>
        </main>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;