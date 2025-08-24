// import { useState, useEffect } from "react";
// import "../Styles/Categories.css";
// import Card from "./Card";
// import { ImSpinner9 } from "react-icons/im";

// const Categories = () => {
//   const [apiData, SetApiData] = useState([]);

//   const Fetch_api = async () => {
//     try {
//       const res = await fetch("https://fakestoreapi.com/products");
//       const data = await res.json();
//       SetApiData(data);
//     } catch (error) {
//       console.log(`Error from Api request ${error}`);
//     }
//   };

//   const Filter_categories = (text) => {
//     const result = apiData.filter((curr_data) => {
//       return curr_data.category === text;
//     });

//     SetApiData(result);
//     console.log(apiData);
//   };

//   // const Categories_Api = async () => {
//   //   const res = await fetch(`https://fakestoreapi.com/products/category/`);
//   //   const data = await res.json();
//   //   console.log(data);
//   // };

//   //   console.log(Fetch_api());

//   useEffect(() => {
//     Fetch_api();
//   }, []);

//   const mapped = apiData.map((ele, idx) => {
//     return <Card Card_data={ele} key={idx} />;
//   });
//   // console.log(mapped);

//   const categories_btn = () => {};

//   return (
//     <div className="Categories_cont">
//       <div className="Categories_child">
//         {/* Categories button */}

//         {apiData ? (
//           <div>
//             <div className="cat_btn_holder">
//               <button
//                 className="cat_btn"
//                 onClick={() => Filter_categories("jewelery")}
//               >
//                 {" "}
//                 hey
//               </button>
//             </div>

//             <div className="mapped_data">{mapped}</div>
//           </div>
//         ) : (
//           <ImSpinner9 className="spinner" />
//         )}
//       </div>
//     </div>
//   );
// };

// export default Categories;

import { useState, useEffect } from "react";
import "../Styles/Categories.css";
import Card from "./Card";
import { ImSpinner9 } from "react-icons/im";

const Categories = () => {
  const [apiData, setApiData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const Fetch_api = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setApiData(data);
      setFilteredData(data); // initialize with all products
    } catch (error) {
      console.log(`Error from Api request ${error}`);
    }
  };

  const Filter_categories = (category) => {
    if (category === "all") {
      setFilteredData(apiData); // reset back to all
    } else {
      const result = apiData.filter(
        (curr_data) => curr_data.category === category
      );
      setFilteredData(result);
    }
  };

  useEffect(() => {
    Fetch_api();
  }, []);

  return (
    <div className="Categories_cont">
      <div className="Categories_child">
        {apiData.length > 0 ? (
          <div>
            {/* Categories button */}
            <div className="cat_btn_holder">
              <button
                className="cat_btn"
                onClick={() => Filter_categories("all")}
              >
                All
              </button>
              <button
                className="cat_btn"
                onClick={() => Filter_categories("jewelery")}
              >
                Jewelery
              </button>
              <button
                className="cat_btn"
                onClick={() => Filter_categories("electronics")}
              >
                Electronics
              </button>
              <button
                className="cat_btn"
                onClick={() => Filter_categories("men's clothing")}
              >
                Men
              </button>
              <button
                className="cat_btn"
                onClick={() => Filter_categories("women's clothing")}
              >
                Women
              </button>
            </div>

            <div className="mapped_data">
              {filteredData.map((ele, idx) => (
                <Card Card_data={ele} key={idx} />
              ))}
            </div>
          </div>
        ) : (
          <ImSpinner9 className="spinner" />
        )}
      </div>
    </div>
  );
};

export default Categories;
