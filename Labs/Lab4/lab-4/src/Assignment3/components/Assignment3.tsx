import { useState } from "react";
import { useAutoFocus } from "../hooks/useAutoFocus";
import "../Assignment3.css";

export default function Assignment3() {
  const inputRef = useAutoFocus<HTMLInputElement>();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="container">
      <form className="search-box" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      <div className="results">
        <h1>Search results:</h1>
        {query && <p>These are some results.</p>}
      </div>
    </div>
  );
}
