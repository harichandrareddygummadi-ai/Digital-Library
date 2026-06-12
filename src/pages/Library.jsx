import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ResourceCard from "../components/ResourceCard";

function Library({
  resources,
  addToCart,
}) {
  const [search, setSearch] = useState("");

  const filtered = resources.filter((book) =>
    book.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>📚 Library Resources</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="grid">
        {filtered.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Library;