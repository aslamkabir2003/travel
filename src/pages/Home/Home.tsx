import { useState } from "react";
import "./Home.css";
import { FaSearch, FaMicrophone } from "react-icons/fa";

export default function Home() {
  const [search, setSearch] = useState<string>("");

  const handleSearchClick = () => {
    alert(`Searching for: ${search}`);
    console.log("Search:", search);
  };

  return (
    <div className="home-hero">
      
      <div className="search-wrapper">

        {/* Left Search Icon */}
        <FaSearch className="left-icon" />

        <input
          type="text"
          placeholder="Search Proveler or explore places..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
        />

        {/* Right Mic Icon */}
        <button
          className="search-icon"
          onClick={handleSearchClick}
        >
          <FaMicrophone />
        </button>

      </div>

    </div>
  );
}
