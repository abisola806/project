// src/App.jsx
import { Card } from "react-bootstrap";
import product from "./Product";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

function App() {
  const firstName = "John"; // Change this to "" if no name

  return (
    <div style={{ padding: "20px" }}>
      <Card style={{ width: "18rem", margin: "auto" }}>
        <Card.Body>
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        {firstName ? (
          <>
            <h3>Hello, {firstName}!</h3>
            <img
              src="https://via.placeholder.com/150"
              alt="hello"
              style={{ marginTop: "10px" }}
            />
          </>
        ) : (
          <h3>Hello, there!</h3>
        )}
      </div>
    </div>
  );
}

export default App;
