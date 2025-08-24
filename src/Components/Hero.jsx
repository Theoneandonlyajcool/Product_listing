import React from "react";
import "../Styles/Hero.css";
import Button from "./Button";

const Hero = () => {
  return (
    <div className="Hero_cnt">
      <div className="Hero_child">
        {/* Text content */}

        <div className="Hero_text_cnt">
          {/* Text */}

          <div className="Hero_text">
            <h1>Shopping</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Consequuntur odio dolor explicabo. Ipsum, omnis corrupti? Impedit
              excepturi facilis unde harum, laborum quidem earum quibusdam
              voluptatibus minima ab odit ullam ducimus.
            </p>
          </div>

          <Button text={"Get Started"} />
        </div>

        {/* Image */}
        <div className="Hero_image_cnt">
          <img src="/images-removebg-preview.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
