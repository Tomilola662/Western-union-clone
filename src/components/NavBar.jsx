import logo from "../assets/wunion.svg";
import Button from "./Button";

export default function NavBar() {
  return (
    <header className="header">
      <div className="logo">
        <a href="#">
          <img src={logo} alt="western union" />
        </a>
      </div>
      <nav>
        <ul>
          <li>
            <a href="">Send Money</a>
          </li>
          <li>
            <a href="">Find Locations</a>
          </li>
          <li>
            <a href="">EN</a>
          </li>
          <li>
            <button>
              <i className="fa-thin fa-bars"></i>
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
    </header>
  );
}
