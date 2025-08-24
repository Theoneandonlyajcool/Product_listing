import React from "react";
import "../Styles/Header.css";
import { useState, useEffect } from "react";
import { FaUserCircle, FaSearch } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";
import { IoIosClose } from "react-icons/io";
import { GoChevronDown } from "react-icons/go";
import Button from "./Button";

const Header = () => {
  const [showMB, SetshowMB] = useState(false);
  return (
    <div className="Header_cont">
      <div className="Header_child">
        {/* Logo */}
        <div className="Header_logo">Auxle</div>

        {/* Links */}
        <div className="Header_link">
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Store</li>
            <li>Blog</li>
          </ul>
        </div>

        <div className="Header_icons">
          <div className="The_icons">
            <FaSearch className="icon" />
            <FaUserCircle className="icon" />
          </div>
          <Button text={"Contact us"} />
        </div>

        {/* Mobile nav */}
        <div className="mobile_nav">
          <IoMenu className="menu_icon" onClick={() => SetshowMB(true)} />

          {/* Contents */}
          {showMB && (
            <div className="mb_cnt">
              <ul>
                <li>
                  Home <GoChevronDown />
                </li>
                <li>
                  About <GoChevronDown />
                </li>
                <li>
                  Store <GoChevronDown />
                </li>
                <li>
                  Blog <GoChevronDown />
                </li>
              </ul>

              <div className="mb_close">
                <IoIosClose
                  className="close"
                  onClick={() => SetshowMB(false)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
