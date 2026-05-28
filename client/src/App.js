import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.log(error));
  }, []);

  return (
  <div className="app">
    <h1>MERN User Card App</h1>

    <div className="card-container">
      {users.map((user) => (
        <div className="card" key={user._id}>
          <h2>{user.name}</h2>
          <p>Role: {user.role}</p>
          <p>Email: {user.email}</p>
        </div>
      ))}
    </div>
  </div>
);
}

export default App;