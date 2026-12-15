import { useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import "./App.css";
import { CurrentUserContext } from "./contexts/CurrentUserContext";
import { getCurrentUser } from "./utils/authApi";

import AboutMe from "./components/AboutMe/AboutMe";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Navigation from "./components/Header/Navigation/Navigation";
import LoginModal from "./components/LoginModal/LoginModal";
import Main from "./components/Main/Main";
import MyRequests from "./components/MyRequests/MyRequests";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import SignupModal from "./components/SignupModal/SignupModal";
import SignupSuccessModal from "./components/SignupSuccessModal/SignupSuccessModal";
import ContactTipsPage from "./pages/WeldingTopicPages/ContactTipsPage/ContactTipsPage";
import TermsAndConditions from "./pages/TermsAndConditions/TermsAndConditions";
import MigWeldingPage from "./pages/WeldingTopicPages/MigWeldingPage/MigWeldingPage";
import StickWeldingPage from "./pages/WeldingTopicPages/StickWeldingPage/StickWeldingPage";
import TigWeldingPage from "./pages/WeldingTopicPages/TigWeldingPage/TigWeldingPage";

function App() {
  const [activeModal, setActiveModal] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();

  const closeActiveModal = () => {
    setActiveModal("");
  };

  const handleLoginClick = () => {
    setActiveModal("login");
  };

  const handleSignupClick = () => {
    setActiveModal("signup");
  };

  const handleSignupSuccess = () => {
    setActiveModal("signupSuccess");
  };

  const handleLoginSuccess = (data) => {
    localStorage.setItem("jwt", data.token);
    setCurrentUser(data.user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  const handleUserUpdate = (updatedUser) => {
    setCurrentUser(updatedUser);
  };

  useEffect(() => {
    const token = localStorage.getItem("jwt");

    if (!token) {
      setIsAuthLoading(false);
      return;
    }

    const restoreUser = async () => {
      try {
        const data = await getCurrentUser(token);

        setCurrentUser(data.user);
        setIsLoggedIn(true);
      } catch (error) {
        console.error("Failed to restore user:", error);

        localStorage.removeItem("jwt");
        setCurrentUser(null);
        setIsLoggedIn(false);
      } finally {
        setIsAuthLoading(false);
      }
    };

    restoreUser();
  }, []);

  useEffect(() => {
    if (location.state?.openLogin) {
      setActiveModal("login");

      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location, navigate]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (location.hash) {
        const sectionId = location.hash.substring(1);
        const section = document.getElementById(sectionId);
        const navigation = document.querySelector(".navigation");

        if (section) {
          const navigationHeight =
            navigation?.getBoundingClientRect().height || 0;

          const sectionPosition =
            section.getBoundingClientRect().top + window.scrollY;

          window.scrollTo({
            top: sectionPosition - navigationHeight,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          });
        }
      } else {
        window.scrollTo({
          top: 0,
          behavior: "instant",
        });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.key]);

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="page">
        <Navigation
          onLoginClick={handleLoginClick}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
          onUserUpdate={handleUserUpdate}
        />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />

                <Main
                  isLoggedIn={isLoggedIn}
                  onLoginClick={handleLoginClick}
                  onSignupClick={handleSignupClick}
                />
              </>
            }
          />

          <Route path="/mig-welding" element={<MigWeldingPage />} />

          <Route path="/tig-welding" element={<TigWeldingPage />} />

          <Route path="/stick-welding" element={<StickWeldingPage />} />

          <Route
            path="/articles/mig-contact-tips"
            element={<ContactTipsPage />}
          />

          <Route
            path="/my-requests"
            element={
              <ProtectedRoute
                isLoggedIn={isLoggedIn}
                isAuthLoading={isAuthLoading}
              >
                <MyRequests />
              </ProtectedRoute>
            }
          />

          <Route path="/terms" element={<TermsAndConditions />} />

          <Route path="/about-me" element={<AboutMe />} />
        </Routes>

        <Footer />

        <LoginModal
          isOpen={activeModal === "login"}
          onClose={closeActiveModal}
          onSignupClick={handleSignupClick}
          onLoginSuccess={handleLoginSuccess}
        />

        <SignupModal
          onClose={closeActiveModal}
          isOpen={activeModal === "signup"}
          onLoginClick={handleLoginClick}
          onSignupSuccess={handleSignupSuccess}
        />

        <SignupSuccessModal
          isOpen={activeModal === "signupSuccess"}
          onClose={closeActiveModal}
          onLoginClick={handleLoginClick}
        />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
