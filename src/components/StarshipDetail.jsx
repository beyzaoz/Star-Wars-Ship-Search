import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function StarshipDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [starship, setStarship] = useState(null);

  useEffect(() => {
    fetch(`https://swapi.dev/api/starships/${id}/`)
      .then((res) => res.json())
      .then((data) => setStarship(data));
  }, [id]);

  if (!starship) return <p style={{ textAlign: "center" }}>Yükleniyor...</p>;

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>{starship.name}</h1>
      <p>
        <strong>Model:</strong> {starship.model}
      </p>
      <p>
        <strong>Mürettebat:</strong> {starship.crew}
      </p>
      <p>
        <strong>Yolcu:</strong> {starship.passengers}
      </p>
      <p>
        <strong>Maks Hız:</strong> {starship.max_atmosphering_speed}
      </p>
      <p>
        <strong>Üretici:</strong> {starship.manufacturer}
      </p>
      <p>
        <strong>Kargo Kapasitesi:</strong> {starship.cargo_capacity}
      </p>
      <button
        onClick={() => navigate(-1)}
        style={{ padding: "10px 20px", marginTop: "20px" }}
      >
        Geri
      </button>
    </div>
  );
}

export default StarshipDetail;
