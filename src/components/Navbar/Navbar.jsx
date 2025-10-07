import "./Navbar.css";
import logo from "../../assets/logo.png";
import arrowIcon from "../../assets/arrow_icon.png";
import { useContext } from "react";
import { CoinContext } from "../../context/CoinContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { setCurrency, currency } = useContext(CoinContext);

  const handleCurrency = (e) => {
    const selected = e.target.value;

    if (selected === "usd") {
      setCurrency({ name: "usd", symbol: "$" });
    } else if (selected === "eur") {
      setCurrency({ name: "eur", symbol: "€" });
    }
  };

  return (
    <div className="navbar">
      <Link to={"/"}>
        <img src={logo} alt="logo" className="logo" />
      </Link>

      <ul>
        <Link to={"/"}>Home</Link>
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>

      <div className="nav-right">
        <select onChange={handleCurrency}>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
        </select>
        <button>
          Sign up <img src={arrowIcon} alt="arrow icon" />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
