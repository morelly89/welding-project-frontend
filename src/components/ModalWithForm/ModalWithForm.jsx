import Modal from "../Modal/Modal";
import "./ModalWithForm.css";

function ModalWithForm({ isOpen, onClose, onSubmit, title, children }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <form className="modal__form" onSubmit={onSubmit}>
        {children}
      </form>
    </Modal>
  );
}

export default ModalWithForm;
