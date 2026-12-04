import Modal from "../Modal/Modal";
import "./SignupSuccessModal.css";

function SignupSuccessModal({ isOpen, onClose, onLoginClick }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Registration Successful!"
      titleClassName="signup-success-modal__title"
    >
      <div className="signup-success-modal__icon">✓</div>
      <p>Your account has been successfully created.</p>
      <button
        className="signup-success-modal__button"
        onClick={onLoginClick}
        type="button"
      >
        Log In
      </button>
    </Modal>
  );
}

export default SignupSuccessModal;
