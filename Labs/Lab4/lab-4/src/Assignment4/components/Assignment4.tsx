import { useMemo, useState } from "react";
import "../Assignment4.css";
import { users } from "../data/users";

export default function Assignment4() {
  const [input, setInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  console.log("Fetched");

  const filteredUsers = useMemo(() => {
    if (!searchTerm) return [];

    return users.filter((user) => user.name.includes(searchTerm));
  }, [searchTerm]);

  const handleSearch = () => {
    setSearchTerm(input);
  };

  return (
    <div className="container">
      <div className="search-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search user..."
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <ul className="results">
        {filteredUsers.map((user) => (
          <li key={user.id}>
            <span className="dot">•</span>
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
