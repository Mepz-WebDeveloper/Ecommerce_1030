import logo from "./Image/EcomerceIcon.png";
import { FaUser, FaBagShopping, FaHeart } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import "./header.css";

function Header({ isLogin, setIsLogin }) {
  return (
    <div className="wholeHeader">
      <div className="header">
        <div className="logo">
          <img src={logo} height="52" alt="Logo" />
        </div>
        <ul>
          <li onClick={() => setIsLogin(!isLogin)}>Men</li>
          <li>Women</li>
          <li>Kids</li>
          <div className="searchWrapper">
            <FaSearch className="search-icon" />
            <input
              className="search"
              type="text"
              placeholder="Search for Brands, Products and More"
            />
          </div>
        </ul>
        <div className="icon">
          {!isLogin && (
            <div onClick={() => setIsLogin(!isLogin)} className="userIcon">
              <FaUser />
              <label>Profile</label>
            </div>
          )}
          <div className="heartIcon">
            <FaHeart />
            <label>Wishlist</label>
          </div>
          <div className="bagIcon">
            <FaBagShopping />
            <label>Bag</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
