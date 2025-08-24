import "../Styles/Card.css";
const Card = ({ Card_data }) => {
  const rd1 = Math.floor(Math.random() * 300);
  const rd2 = Math.floor(Math.random() * 300);
  const rd3 = Math.floor(Math.random() * 300);
  // console.log(rd1, rd2, rd3);
  const desc_len = Card_data.description;
  // console.log(desc_len.length);
  // console.log(Card_data);

  return (
    <div
      className="card_container"
      style={{ backgroundColor: `rgb(${rd1}, ${rd2}, ${rd3})` }}
    >
      <div className="card_child">
        {/* Content */}

        <div className="Card_content">
          {/* Category */}

          <div className=" C-h">
            <h1
              className="Category"
              style={{ color: `rgb(${rd1}, ${rd2}, ${rd3})` }}
            >
              {Card_data.category}
            </h1>
          </div>

          {/* Image and price */}
          <div className="i_p">
            <img src={Card_data.image} alt="" />
            {/* price */}

            <p>${Math.floor(Card_data.price)}</p>
          </div>

          {/* description */}
          <div className="desc">
            <p>{desc_len > 30 ? desc_len.slice(0, 30) + "..." : desc_len} </p>
          </div>
        </div>

        {/* Add to cart */}
        <div className="ATC">ADD TO CART</div>
      </div>
    </div>
  );
};

export default Card;
