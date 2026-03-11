import { BrowserRouter, Routes, Route } from "react-router-dom";
import Gallery from "./pages/Gallery";
import NFTDetails from "./pages/NftDetails.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/nft/:id" element={<NFTDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
