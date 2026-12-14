import "./Header.css";
import Hero from "./Hero/Hero";

function Header({ onLoginClick, isLoggedIn }) {
  return (
    <header className="header" id="home">
      <Hero isLoggedIn={isLoggedIn} onLoginClick={onLoginClick} />
    </header>
  );
}

export default Header;
