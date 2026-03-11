import { Link } from "react-router-dom";

function NFTCard({ nft }) {
  return (
    <Link to={`/nft/${nft.id}`} className="nft-card">
      <img src={nft.image} alt={nft.name} />
      <div className="card-body">
        <h3>{nft.name}</h3>
        <p className="artist">By {nft.artist}</p>
        <p className="price">{nft.price} ETH</p>
      </div>
    </Link>
  );
}

export default NFTCard;
