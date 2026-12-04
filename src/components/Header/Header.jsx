import "./Header.css";
import Hero from "./Hero/Hero";
import Navigation from "./Navigation/Navigation";

function Header({ onLoginClick, isLoggedIn, onLogout, onUserUpdate }) {
  return (
    <header className="header" id="home">
      <Navigation
        onLoginClick={onLoginClick}
        isLoggedIn={isLoggedIn}
        onLogout={onLogout}
        onUserUpdate={onUserUpdate}
      />
      <Hero isLoggedIn={isLoggedIn} onLoginClick={onLoginClick} />
    </header>
  );
}

export default Header;
