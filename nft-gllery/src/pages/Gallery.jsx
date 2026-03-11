import { useState } from "react";
import nftData from "../data/nftData";
import NFTCard from "../Components/NFTCard";

function Gallery() {
  const [sort, setSort] = useState("");

  const sortedNFTs = [...nftData].sort((a, b) => {
    if (sort === "price") return a.price - b.price;
    if (sort === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="container">
      <h1 className="title">NFT Gallery</h1>

      <select className="sort" onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort NFTs</option>
        <option value="price">By Price</option>
        <option value="name">By Name</option>
      </select>

      <div className="grid">
        {sortedNFTs.map((nft) => (
          <NFTCard key={nft.id} nft={nft} />
        ))}
      </div>
    </div>
  );
}

export default Gallery;
