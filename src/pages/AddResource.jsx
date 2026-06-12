import { useState } from "react";

function AddResource({ addResource }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title || !author || !category) {
      alert("Fill all fields");
      return;
    }

    addResource({
      id: Date.now(),
      title,
      author,
      category,
    });

    setTitle("");
    setAuthor("");
    setCategory("");

    alert("Book Added Successfully");
  };

  return (
    <div className="container">
      <h1>Add Resource</h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) =>
            setAuthor(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        />

        <button type="submit">
          Add Resource
        </button>
      </form>
    </div>
  );
}

export default AddResource;