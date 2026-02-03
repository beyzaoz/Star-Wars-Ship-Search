import { useState, useEffect } from "react";
import StarshipCard from "./StarshipCard";

function StarshipList() {
  const [starships, setStarships] = useState([]);
  const [next, setNext] = useState(null);
  const [search, setSearch] = useState("");

  const fetchStarships = async (url = "https://swapi.dev/api/starships/") => {
    const res = await fetch(url);
    const data = await res.json();
    setStarships((prev) => [...prev, ...data.results]);
    setNext(data.next);
  };

  useEffect(() => {
    fetchStarships();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const res = await fetch(
      `https://swapi.dev/api/starships/?search=${search}`,
    );
    const data = await res.json();
    setStarships(data.results);
    setNext(data.next);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Star Wars Yıldız Gemileri</h1>
      <form
        onSubmit={handleSearch}
        style={{ marginBottom: "20px", textAlign: "center" }}
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Ad veya model ile ara..."
          style={{ padding: "8px", width: "200px", marginRight: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 12px" }}>
          Ara
        </button>
      </form>

      <div
        style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}
      >
        {starships.map((ship, index) => (
          <StarshipCard key={index} starship={ship} id={index + 1} />
        ))}
      </div>

      {next && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            onClick={() => fetchStarships(next)}
            style={{ padding: "10px 20px" }}
          >
            Daha Fazla
          </button>
        </div>
      )}
    </div>
  );
}

export default StarshipList;
