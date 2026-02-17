import React from "react";

interface ModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (formData: { name: string; email: string; role: string }) => void;
}

const Modal: React.FC<ModalProps> = ({ show, onClose, onSubmit }) => {
  if (!show) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name")?.toString() || "";
    const email = formData.get("email")?.toString() || "";
    const role = formData.get("role")?.toString() || "User";
    onSubmit({ name, email, role });
  };

  return (
    <div className="modal show d-block" tabIndex={-1}>
      <div className="modal-dialog">
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title">Add New User</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>
            <div className="modal-body">
              <input
                name="name"
                placeholder="Name"
                className="form-control mb-2"
                required
              />
              <input
                name="email"
                placeholder="Email"
                type="email"
                className="form-control mb-2"
                required
              />
              <select name="role" defaultValue="User" className="form-select">
                <option>User</option>
                <option>Admin</option>
                <option>Editor</option>
              </select>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Modal;
