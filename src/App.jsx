import { useEffect, useState } from "react";
import Product from "./molecule/Product";
import { HashLoader } from "react-spinners";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((v) => {
        setTimeout(() => {
          setData(v.products);
          setLoading(false);
        }, 3000);
      });
  }, []);

  //카테고리에 따라 필터링
  const filteredData =
    category === "all" ? data : data.filter((v) => v.category === category);

  return (
    <>
      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
          }}
        >
          <HashLoader color="#f475ff" />
        </div>
      ) : (
        // 로딩 끝나면 상품 및 버튼 표시
        <>
          <div style={{ marginBottom: "20px", textAlign: "center" }}>
            <button onClick={() => setCategory("all")}>ALL</button>
            <button onClick={() => setCategory("beauty")}>Beauty</button>
            <button onClick={() => setCategory("fragrances")}>
              Fragrances
            </button>
            <button onClick={() => setCategory("furniture")}>Furniture</button>
            <button onClick={() => setCategory("groceries")}>Groceries</button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: "16px",
            }}
          >
            {filteredData.map((v) => (
              <Product {...v} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default App;
