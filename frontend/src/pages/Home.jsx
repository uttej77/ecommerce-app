import { useEffect, useState } from "react";
import API from "../services/api";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>Products</h1>

      {products.map(p => (
        <div key={p._id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Home;