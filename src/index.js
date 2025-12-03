import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";

import Header from "./components/Header";
import Card from "./components/Card";

import "./App.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

function App() {
  const bg = `hsl(${Math.random() * 360}, 70%, 85%)`;

  const items = [
    ["Star Wars", "Klasyczna saga science-fiction."],
    ["Avengers", "Superbohaterowie walczący o Ziemię."],
    ["Auta", "Animacja o świecie żywych samochodów."],
    ["Matrix", "Film o symulacji rzeczywistości."],
    ["Interstellar", "Podróż w kosmos w poszukiwaniu ratunku."]
  ];

  const [search, setSearch] = useState("");
  const [username, setUsername] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("username");
    if (saved) setUsername(saved);
  }, []);

  function askName() {
    const name = prompt("Podaj imię:");
    if (name) {
      localStorage.setItem("username", name);
      setUsername(name);
    }
  }

  const quotes = [
    "Dobry film zostaje w pamięci na lata.",
    "Kino pozwala przeżyć wiele historii.",
    "Każdy film to inna podróż.",
    "Najlepsze filmy to te, które coś w nas zostawiają."
  ];

  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  const filtered = items.filter(([title]) =>
    title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ background: bg, minHeight: "100vh", padding: 20 }}>
      <Header />

      {username && <h2>Witaj, {username}!</h2>}

      <button onClick={askName}>Przedstaw się</button>

      <h3>Szukaj filmu:</h3>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Wpisz tytuł"
        className="searchBox"
      />

      <div className="cards">
        {filtered.map(([title, desc]) => (
          <Card key={title} title={title} desc={desc} />
        ))}
      </div>

      <p className="quote"> {quote}</p>
    </div>
  );
}

root.render(<App />);
