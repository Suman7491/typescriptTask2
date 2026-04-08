import { useState } from "react";
import "./App.css";
import Child from "./Child";

function App() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>User Form</h2>

        <input
          type="text"
          onChange={handleChange}
          placeholder="Enter your name"
        />

        <input
          type="email"
          onChange={handleEmail}
          placeholder="Enter your email"
        />

        <Child name={name} email={email} />
      </div>
    </div>
  );
}

export default App;
