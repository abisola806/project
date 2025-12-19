import { Card } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/image";
import product from "./Product";

function App() {
  const firstName = "John"; // change this or leave it empty ""

  return (
    <div style={{ padding: "20px" }}>
      <Card style={{ width: "18rem", margin: "auto" }}>
        <Card.Body>
          <Image image={product.image} name={product.name} />
          <Name name={product.name} />
          <Price price={product.price} />
          <Description description={product.description} />
        </Card.Body>
      </Card>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        {firstName ? (
          <>
            <h3>Hello, {firstName}!</h3>
            <img
              src="https://via.placeholder.com/150"
              alt="hello"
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
