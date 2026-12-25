import { useState, useEffect } from "react";
import axios from "axios";

const UserDetails = ({ refresh }) => {
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editedUserData, setEditedUserData] = useState({});
  const [error, setError] = useState("");

  // Fetch users on mount and whenever `refresh` changes
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://localhost:3001/users");
        setUsers(response.data);
        setError("");
      } catch (err) {
        console.error("Error retrieving data", err);
        setError("Could not load users. Is the server running?");
      }
    };
    fetchUsers();
  }, [refresh]);

  const handleEdit = (user) => {
    setEditingUserId(user.id);
    setEditedUserData(user);
    setError("");
  };

  const handleCancel = () => {
    setEditingUserId(null);
    setEditedUserData({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedUserData({ ...editedUserData, [name]: value });
  };

  const handleSave = async (userId) => {
    try {
      const response = await axios.put(`http://localhost:3001/users/${userId}`, {
        name: editedUserData.name,
        email: editedUserData.email,
        age: editedUserData.age === "" || editedUserData.age == null
          ? null
          : Number(editedUserData.age),
        city: editedUserData.city,
      });

      setUsers(users.map((u) => (u.id === userId ? response.data : u)));
      setEditingUserId(null);
      setEditedUserData({});
      setError("");
    } catch (err) {
      console.error("Error updating user", err);
      const message = err.response?.data?.error || "Failed to update user";
      setError(Array.isArray(message) ? message.join(", ") : message);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await axios.delete(`http://localhost:3001/users/${userId}`);
      setUsers(users.filter((u) => u.id !== userId));
      setError("");
    } catch (err) {
      console.error("Error deleting user", err);
      setError("Failed to delete user");
    }
  };

  return (
    <div className="container">
      <div className="card-head">
        <h2>User Details</h2>
        <span className="badge">{users.length} {users.length === 1 ? "user" : "users"}</span>
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      {users.length === 0 ? (
        <div className="empty-state">
          <p>No users yet.</p>
          <span>Create one using the form.</span>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="user-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>City</th>
                <th className="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isEditing = editingUserId === user.id;

                return (
                  <tr key={user.id} className={isEditing ? "is-editing" : ""}>
                    <td data-label="ID" className="cell-id">{user.id}</td>

                    <td data-label="Name">
                      {isEditing ? (
                        <input className="cell-input" type="text" name="name"
                          value={editedUserData.name ?? ""} onChange={handleChange} />
                      ) : (
                        <span className="cell-name">{user.name}</span>
                      )}
                    </td>

                    <td data-label="Email">
                      {isEditing ? (
                        <input className="cell-input" type="email" name="email"
                          value={editedUserData.email ?? ""} onChange={handleChange} />
                      ) : (
                        user.email
                      )}
                    </td>

                    <td data-label="Age">
                      {isEditing ? (
                        <input className="cell-input" type="number" min="0" name="age"
                          value={editedUserData.age ?? ""} onChange={handleChange} />
                      ) : (
                        user.age ?? "-"
                      )}
                    </td>

                    <td data-label="City">
                      {isEditing ? (
                        <input className="cell-input" type="text" name="city"
                          value={editedUserData.city ?? ""} onChange={handleChange} />
                      ) : (
                        user.city || "-"
                      )}
                    </td>

                    <td data-label="Actions" className="cell-actions">
                      {isEditing ? (
                        <>
                          <button className="btn btn-primary btn-sm" onClick={() => handleSave(user.id)}>Save</button>
                          <button className="btn btn-ghost btn-sm" onClick={handleCancel}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(user)}>Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user.id)}>Delete</button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserDetails;