import { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CurrentUserContext } from "../../../contexts/CurrentUserContext";
import { updateCurrentUser, updateProfileImage } from "../../../utils/authApi";
import WeldingAnimation from "../WeldingAnimation/WeldingAnimation";
import "./Navigation.css";

function Navigation({ onLoginClick, isLoggedIn, onLogout, onUserUpdate }) {
  const currentUser = useContext(CurrentUserContext);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || "");

  const navigate = useNavigate();

  const getInitials = (name) => {
    if (!name) return "";

    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleStartEdit = () => {
    setName(currentUser.name);
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("jwt");

      const data = await updateCurrentUser(token, {
        name,
      });

      onUserUpdate(data.user);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    try {
      const token = localStorage.getItem("jwt");

      const data = await updateProfileImage(token, file);

      onUserUpdate(data.user);
    } catch (error) {
      console.error("Failed to update profile image:", error);
    }
  };

  const handleCancelEdit = () => {
    setName(currentUser.name);
    setIsEditing(false);
  };

  const handleRequestProject = (e) => {
    if (!isLoggedIn) {
      e.preventDefault();
      onLoginClick();
    }
  };

  const handleCloseProfileMenu = () => {
    setIsProfileMenuOpen(false);
  };

  const handleMyRequests = () => {
    setIsProfileMenuOpen(false);
    navigate("/my-requests");
  };

  const handleLogoutClick = () => {
    setIsProfileMenuOpen(false);
    setIsEditing(false);
    onLogout();
  };

  return (
    <nav className="navigation">
      <WeldingAnimation />

      <h1 className="navigation__title">
        Morelly<span>Welding</span>
      </h1>

      <div className="navigation__link-container">
        <Link className="navigation__link" to="/">
          Home
        </Link>

        <Link className="navigation__link" to="/#topics">
          Topics
        </Link>

        <Link className="navigation__link" to="/#projects">
          Projects
        </Link>

        <Link className="navigation__link" to="/#about">
          About
        </Link>

        <Link
          className="navigation__link"
          to="/#project-request"
          onClick={handleRequestProject}
        >
          Request a Project
        </Link>

        <Link className="navigation__link" to="/#contact">
          Contact
        </Link>

        <NavLink to="/about-me" className="navigation__link">
          About Me
        </NavLink>
      </div>

      {isLoggedIn && currentUser ? (
        <div className="navigation__profile">
          <button
            className="navigation__profile-button"
            type="button"
            aria-label="Open profile menu"
            aria-expanded={isProfileMenuOpen}
            onClick={() => setIsProfileMenuOpen((prev) => !prev)}
          >
            {currentUser.profileImage ? (
              <img
                src={currentUser.profileImage}
                alt="Profile photo"
                className="navigation__profile-image"
              />
            ) : (
              getInitials(currentUser.name)
            )}
          </button>

          {isProfileMenuOpen && (
            <>
              <div
                className="navigation__profile-overlay"
                onClick={handleCloseProfileMenu}
                aria-hidden="true"
              />

              <div className="navigation__profile-menu">
                <div className="navigation__profile-info">
                  <div>
                    {isEditing ? (
                      <input
                        className="navigation__profile-name-input"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    ) : (
                      <p className="navigation__profile-name">
                        {currentUser.name}
                      </p>
                    )}

                    <p className="navigation__profile-email">
                      {currentUser.email}
                    </p>
                  </div>
                </div>

                <div className="navigation__profile-actions">
                  {isEditing ? (
                    <div className="navigation__profile-edit-actions">
                      <button
                        className="navigation__profile-menu-button"
                        type="button"
                        onClick={handleSave}
                      >
                        Save
                      </button>

                      <button
                        className="navigation__profile-menu-button"
                        type="button"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      className="navigation__profile-menu-button"
                      type="button"
                      onClick={handleStartEdit}
                    >
                      Edit Name
                    </button>
                  )}

                  <input
                    id="profile-image-input"
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageChange}
                  />

                  <button
                    className="navigation__profile-menu-button"
                    type="button"
                    onClick={() =>
                      document.getElementById("profile-image-input").click()
                    }
                  >
                    Change Photo
                  </button>

                  <button
                    className="navigation__profile-menu-button"
                    type="button"
                    onClick={handleMyRequests}
                  >
                    My Requests
                  </button>

                  <button
                    className="navigation__profile-menu-button navigation__profile-menu-button_logout"
                    type="button"
                    onClick={handleLogoutClick}
                  >
                    Log Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <button
          className="navigation__login-button"
          type="button"
          onClick={onLoginClick}
        >
          Login
        </button>
      )}
    </nav>
  );
}

export default Navigation;
