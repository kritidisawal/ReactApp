// src/components/Table/Table.tsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import Header from "../Header/Header";
import Modal from "../Modal/Modal";
import type { User } from "../../types/user";
import { addUserAsync } from "../../store/userSlices";


interface TableProps {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const Table: React.FC<TableProps> = ({ showModal, setShowModal }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { list: users, loading } = useSelector((state: RootState) => state.users);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  const handleAddUser = (formData: { name: string; email: string; role: string }) => {
    const newUser: Omit<User, "id"> = {
      name: formData.name,
      email: formData.email,
      role: formData.role,
      status: "Active",
      company: { name: "Custom Co." },
    };
    dispatch(addUserAsync(newUser)); //  async POST call
    setShowModal(false);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.company?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedUsers = [...filteredUsers].sort((a, b) =>
    sortDirection === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = sortedUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(sortedUsers.length / usersPerPage);

  return (
    <main className="container-fluid px-3 py-2">
      <Header />

      <h2 className="fw-bold text-center mt-4">User List</h2>
      {loading && <p className="text-info text-center">Loading users...</p>}

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by name, email or company..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1);
        }}
      />

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Users</h4>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add User
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th
                style={{ cursor: "pointer" }}
                onClick={() => setSortDirection(sortDirection === "asc" ? "desc" : "asc")}
              >
                Name {sortDirection === "asc" ? "▲" : "▼"}
              </th>
              <th>Email</th>
              <th>Company</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.length ? (
              currentUsers.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.company?.name}</td>
                  <td>{u.role}</td>
                  <td>{u.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <ul className="pagination justify-content-center">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setCurrentPage((p) => p - 1)}>
              Previous
            </button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => (
            <li key={i} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
              <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                {i + 1}
              </button>
            </li>
          ))}
          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setCurrentPage((p) => p + 1)}>
              Next
            </button>
          </li>
        </ul>
      )}

      <Modal show={showModal} onClose={() => setShowModal(false)} onSubmit={handleAddUser} />
    </main>
  );
};

export default Table;
