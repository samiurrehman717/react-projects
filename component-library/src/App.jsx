import { useState } from "react";
import Button from "./components/Button/Button";
import Card from "./components/Card/Card";
import Modal from "./components/Modal/Modal";

const App = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="app-container">
      <h1>React UI Components Library</h1>

      <div className="components-box">
        <Button text="Open Modal" onClick={() => setOpen(true)} />

        <div className="cards-wrapper">
          <Card
            title="Farrukh"
            description="Frontend Developer specialized in React."
            image="https://images.unsplash.com/photo-1766543497004-2fd76e88f605?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDh8dG93SlpGc2twR2d8fGVufDB8fHx8fA%3D%3D"
            buttonText="View Profile"
          />

          <Card
            title="Mahnoor"
            description="UI/UX Designer with modern design skills."
            image="https://images.unsplash.com/photo-1766964855974-1dfcf5107823?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDExfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D"
            buttonText="View Profile"
          />

          <Card
            title="Zahid"
            description="Backend Developer working with Node.js."
            image="https://images.unsplash.com/photo-1765834082477-5f9c1466a7c4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDY2fHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D"
            buttonText="View Profile"
          />
        </div>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="My Modal">
        <p>This is a reusable modal component.</p>
      </Modal>
    </div>
  );
};

export default App;
