import { useParams, Link } from "react-router-dom";
import nftData from "../data/nftData";

function NFTDetails() {
  const { id } = useParams();
  const nft = nftData.find(item => item.id === Number(id));

  if (!nft) return <p>NFT not found</p>;

  return (
    <div className="container">
      <Link to="/">← Back</Link>

      <div className="details">
        <img src={nft.image} alt={nft.name} />
        <div>
          <h2>{nft.name}</h2>
          <p><strong>Artist:</strong> {nft.artist}</p>
          <p><strong>Price:</strong> {nft.price} ETH</p>
          <p>{nft.description}</p>
        </div>
      </div>
    </div>
  );
}

export default NFTDetails;
