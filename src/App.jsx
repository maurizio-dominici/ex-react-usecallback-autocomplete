import { useEffect, useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  console.log(productsData);

  useEffect(() => {
    if (!query.trim()) {
      setProductsData([]);
      return;
    }

    fetch(`http://localhost:3333/products?search=${query}`)
      .then((res) => res.json())
      .then((data) => setProductsData(data));
  }, [query]);

  return (
    <>
      <h1>La mia app</h1>

      <input
        type="text"
        placeholder="Digita qui per le ricerche"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {
        <div className="dropdown">
          {productsData.map((product, i) => (
            <h1 key={i}>{product.brand}</h1>
          ))}
        </div>
      }
    </>
  );
}
