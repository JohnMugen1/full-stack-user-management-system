import { useState } from "react";
import axios from "axios";

function CreateUser({ onUserCreated }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    city: "",
  });
  const [error, setError] = useState("");

  // Send a POST request to create a user
  const createUser = async () => {
    try {
      await axios.post("http://localhost:3001/users/createUser", {
        ...formData,
        age: formData.age === "" ? null : Number(formData.age), // "" is invalid for an INTEGER column
      });
      setError("");
      return true;
    } catch (error) {
      console.error("Error creating user:", error);
      const message = error.response?.data?.error || "Failed to create user";
      setError(Array.isArray(message) ? message.join(", ") : message);
      return false;
    }
  };

  // Called when the form is submitted
  const handleCreateUser = async () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      setError("Name and Email are mandatory fields");
      return;
    }

    const success = await createUser();

    if (success) {
      setFormData({ name: "", email: "", age: "", city: "" });
      setError("");
      onUserCreated();
    }
  };

  // One handler for all inputs, using each input's name attribute
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="newUserForm">
      <h2>Create User</h2>

      <form
        className="user-form"
        onSubmit={(e) => {
          e.preventDefault();
          handleCreateUser();
        }}
      >
        <div className="form-field">
          <label htmlFor="name">Name <span className="required">*</span></label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Jane Wanjiru"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email <span className="required">*</span></label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. jane@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            min="0"
            placeholder="e.g. 28"
            value={formData.age}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            type="text"
            placeholder="e.g. Nairobi"
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary form-submit">
          Save User
        </button>
      </form>

      {/* Error message, styled by .form-error */}
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}

export default CreateUser;