import { Modal, ModalProps } from "@mui/material";
import React from "react";

interface WagyuModalParams {
  children: React.ReactNode;
}

/**
 * Wrapper for modal usages to keep consistent styling.
 */
const WagyuModal = ({ children, className, onClose, open}: WagyuModalParams & ModalProps) => (
  <Modal onClose={onClose} open={open}>
    <div className={`flex flex-col bg-backgroundLight rounded-3xl text-center m-auto mt-[150px] ${className || ""}`}>
      {children}
    </div>
  </Modal>
);

export default WagyuModal;
