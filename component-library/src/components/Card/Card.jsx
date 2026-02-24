
import "./Card.css";

const Card = ({ title, description, image, buttonText }) => {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-img" />
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="card-btn">{buttonText}</button>
    </div>
  );
};

export default Card;
