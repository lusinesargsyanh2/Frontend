import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import UserList from "./components/UserList.jsx";
import AddUser from "./components/AddUser.jsx";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [search, setSearch] = useState("");

  const handleUserAdded = (newUser) => {
    setUsers((prevUsers) => [...prevUsers, newUser]);
  };

  useEffect(() => {
    axios
      .get("http://localhost:3001/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        setErrorMessage(error);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/users/${id}`);

      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase().trim()),
  );

  return (
    <section className="container mt-5">
      <input
        className="form-control mb-3"
        type="text"
        placeholder="Search users by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <UserList
        users={filteredUsers}
        loading={loading}
        error={errorMessage}
        handleDelete={handleDelete}
      />
      <AddUser onUserAdded={handleUserAdded} />
    </section>
  );
}

export default App;
