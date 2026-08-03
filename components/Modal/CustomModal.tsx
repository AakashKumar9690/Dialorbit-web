import React from 'react';
import { Modal } from 'react-bootstrap';

interface CustomModalProps {
  show: boolean;
  handleClose: () => void;
  formComponent: React.ReactNode;
  title: string;
}

const CustomModal: React.FC<CustomModalProps> = ({ show, handleClose, formComponent, title }) => {
  return (
    <Modal
      className="custom-modal"
      show={show}
      onHide={handleClose}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          {title}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {formComponent}
      </Modal.Body>
    </Modal>
  );
};

export default CustomModal;
