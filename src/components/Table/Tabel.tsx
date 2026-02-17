import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import Modal from "../Modal/Modal";   // ✅ import your separate Modal
import type { User } from "../../types/user";

interface TabelProps {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

const Tabel: React.FC<TabelProps> = ({ showModal, setShowModal, users, setUsers }) => {
  const [loading, setLoading] = useState(false);
  // console.log('This is user data', users)

  if(users){
    localStorage.setItem('localUserData', JSON.stringify(users))
  }

  const getLocalUserData =  JSON.parse(localStorage.getItem('localUserData'))
  
  console.log('getLocalUserData', getLocalUserData)
  
  

  // ✅ Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  useEffect(() => {
    if (users.length === 0) {
      const fetchUsers = async () => {
        try {
          setLoading(true);
          const res = await fetch("https://jsonplaceholder.typicode.com/users");
          const data: User[] = await res.json();
          setUsers(
            data.map((u) => ({
              id: u.id,
              name: u.name,
              email: u.email,
              role: "User",
              status: "Active",
              company: { name: u.company?.name || "N/A" },
            }))
          );
        } catch (err) {
          console.error("Failed to fetch users", err);
        } finally {
          setLoading(false);
        }
      };
      fetchUsers();
    }
  }, [users, setUsers]);

  // ✅ Handle new user submission from Modal
  const handleAddUser = (formData: { name: string; email: string; role: string }) => {
    const newUser: User = {
      id: users.length + 1,
      name: formData.name,
      email: formData.email,
      role: formData.role,
      status: "Active",
      company: { name: "Custom Co." },
    };
    setUsers([...users, newUser]);
    setShowModal(false);
  };

  // ✅ Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  return (
    <main className="container-fluid px-3 py-2">
      <Header />

      <div className="row mb-4">
        <div className="col-12">
          <h2 className="fw-bold text-center mt-4">User List</h2>
          {loading && <p className="text-info">Loading users...</p>}
        </div>
      </div>

      {/* ✅ Add User Button */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Users</h4>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          + Add User
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle w-100">
          <thead className="table-dark">
            <tr>
              <th>ID</th><th>Name</th><th>Email</th><th>Company</th><th>Role</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {getLocalUserData.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.company?.name}</td>
                <td>{u.role}</td>
                <td>{u.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Pagination Controls */}
      {users.length > usersPerPage && (
        <nav>
          <ul className="pagination justify-content-center">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
            </li>
            {Array.from({ length: totalPages }, (_, i) => (
              <li key={i} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                <button className="page-link" onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
              </li>
            ))}
            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
            </li>
          </ul>
        </nav>
      )}

      {/* ✅ Modal Integration */}
      <Modal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddUser}
      />
    </main>
  );
};

export default Tabel;
