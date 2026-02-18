import shirt_1 from "./Image/Shirt_1.jpg";
import shirt_2 from "./Image/Shirt_2.jpg";
import shirt_3 from "./Image/Shirt_3.jpg";
import tshirt from "./Image/T-Shirt.jpg";
import jean_1 from "./Image/Jeans_1.jpg";
import jean_2 from "./Image/Jeans_2.jpg";
import formal from "./Image/Formal_1.jpg";
import "./collection.css";
import { useState } from "react";
import Shirt from "./shirt";
import Pant from "./pant";
import Tshirts from "./tshirt";
import Jeans from "./jeans";
const Collection = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: "20px",
          padding: "5px",
          justifyContent: "space-around",
        }}
      >
        <div
          onClick={() => setSelectedItem("Shirt")}
          className="imgDiv"
          style={{ backgroundImage: `url(${shirt_1})` }}
        >
          <label>
            <b>Shirt</b>
          </label>
        </div>
        <div
          onClick={() => setSelectedItem("Tshirts")}
          className="imgDiv"
          style={{ backgroundImage: `url(${tshirt})` }}
        >
          <label>
            <b>T-Shirt</b>
          </label>
        </div>
        <div
          onClick={() => setSelectedItem("Formals")}
          className="imgDiv"
          style={{ backgroundImage: `url(${formal})` }}
        >
          <label>
            <b>Formals</b>
          </label>
        </div>
        <div
          onClick={() => setSelectedItem("Jeans")}
          className="imgDiv"
          style={{ backgroundImage: `url(${jean_2})` }}
        >
          <label>
            <b>Jeans</b>
          </label>
        </div>
        <div
          onClick={() => setSelectedItem("Shorts")}
          className="imgDiv"
          style={{ backgroundImage: `url(${jean_1})` }}
        >
          <label>
            <b>Shorts</b>
          </label>
        </div>
      </div>
      {selectedItem === "Shirt" && <Shirt />}
      {selectedItem === "Formals" && <Pant />}
      {selectedItem === "Jeans" && <Jeans />}
      {selectedItem === "Tshirts" && <Tshirts />}
      {selectedItem === "Shorts" && <Shirt />}
    </div>
  );
};

export default Collection;
