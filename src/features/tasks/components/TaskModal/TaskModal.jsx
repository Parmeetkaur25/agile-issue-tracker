import { useEffect, useRef } from "react";

import "./TaskModal.css";

function TaskModal({ task, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (task) {
      closeButtonRef.current?.focus();
    }
  }, [task]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [onClose]);

  if (!task) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="task-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          className="close-btn"
          onClick={onClose}
        >
          ✕
        </button>

        <h2>{task.title}</h2>

        <div className="modal-section">
          <h4>Description</h4>
          <p>{task.description}</p>
        </div>

        <div className="task-info-grid">

          <div>
            <span>Priority </span>
            <strong>{task.priority}</strong>
          </div>

          <div>
            <span>Status </span>
            <strong>{task.status}</strong>
          </div>

          <div>
            <span>Category </span>
            <strong>{task.category}</strong>
          </div>

          <div>
            <span>Assignee </span>
            <strong>{task.assignee}</strong>
          </div>

          <div>
            <span>Created </span>
            <strong>{task.createdAt}</strong>
          </div>

        </div>
      </div>
    </div>
  );
}

export default TaskModal;