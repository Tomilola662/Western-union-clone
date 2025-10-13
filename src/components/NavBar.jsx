import logo from "../assets/wunion.svg";
import Button from "./Button";
import "../App.css";
import { useState } from "react";

export default function NavBar() {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <header className="header">
      <div className="logo">
        <a href="#">
          <img src={logo} alt="western union" />
        </a>
      </div>
      <nav className={showMenu ? "show" : ""}>
        <ul>
          <li>
            <a href="">Send Money</a>
          </li>
          <li>
            <a href="">Find Locations</a>
          </li>
          <li>
            <span>
              <i
                className="bi bi-globe2"
                style={{ fontSize: "23px", marginRight: "10px" }}
              ></i>
            </span>
            <a href="">EN</a>
          </li>
          <li>
            <button className="menu-btn">
              <i className="fa-solid fa-bars"></i>
            </button>
          </li>
          <li>
            <Button className="btn1">Log in</Button>
          </li>
          <li>
            <Button className="btn2">Register</Button>
          </li>
        </ul>
      </nav>
      <ul className="menu-icons">
        <li>
          <span>
            <i
              className="bi bi-globe2"
              style={{ fontSize: "23px", marginRight: "10px" }}
            ></i>
          </span>
          <a href="">EN</a>
        </li>
        <li>
          <button
            className="menu-btn"
            onClick={() => setShowMenu((prev) => !prev)}
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </li>
      </ul>
    </header>
  );
}
