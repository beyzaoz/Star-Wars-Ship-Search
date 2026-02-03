import { Link } from "react-router-dom";
import "../css/StarshipCard.css";

function StarshipCard({ starship, id }) {
  return (
    <Link to={`/starship/${id}`} className="starship-card">
      <h3>{starship.name}</h3>
      <p>
        <strong>Model:</strong> {starship.model}
      </p>
      <p>
        <strong>Hız:</strong> {starship.max_atmosphering_speed}
      </p>
    </Link>
  );
}

export default StarshipCard;
