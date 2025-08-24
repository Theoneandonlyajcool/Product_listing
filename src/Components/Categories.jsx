import { useState, useEffect } from "react";
import Card from "./Card";
import "../Styles/Categories.css";

const Categories = () => {
  const [apiData, SetApiData] = useState([]);

  const Fetch_api = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      SetApiData(["All", ...data]);
    } catch (error) {
      console.log(`Error from Api request ${error}`);
    }
  };

  //   console.log(Fetch_api());

  useEffect(() => {
    Fetch_api();
  }, []);

  const mapped = apiData.map((ele, idx) => {
    return <Card Card_data={ele} />;
  });
  console.log(mapped);

  return (
    <div className="Categories_cont">
      <div className="Categories_child">
        {/* Categories button */}

        <div className="cat_btn_holder">
          <button classNam="cat_btn"> hey</button>
        </div>

        <div className="mapped_data">{mapped}</div>
      </div>
    </div>
  );
};

export default Categories;
