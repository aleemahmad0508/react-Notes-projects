import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [notes, setNotes] = useState([]);

  // Add note
  function submitHandler(e) {
    e.preventDefault();

    if (title.trim() === "" || details.trim() === "") return;

    const newNote = {
      id: Date.now(),
      title,
      details,
    };

    setNotes([...notes, newNote]);
    setTitle("");
    setDetails("");
  }

  // Delete note
  function deleteHandler(id) {
    const filteredNotes = notes.filter((note) => note.id !== id);
    setNotes(filteredNotes);
  }

  return (
    <div className="bg-black min-h-screen text-white p-4">

      {/* Form Section */}
      <div className="flex justify-center">
        <form onSubmit={submitHandler} className="w-full max-w-md">
          <div className="flex flex-col gap-4 p-6">

            <input
              type="text"
              placeholder="Enter Note"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-white bg-transparent rounded-2xl px-4 py-3 w-full"
            />

            <textarea
              placeholder="Enter details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="border border-white bg-transparent rounded-2xl px-4 py-2 resize-none h-32 w-full"
            />

            <button
              type="submit"
              className="bg-white text-black rounded-2xl py-2 hover:bg-gray-300 transition"
            >
              Add
            </button>

          </div>
        </form>
      </div>

      {/* Notes Section */}
      <div className="mt-10 px-2">
        <h1 className="text-xl md:text-2xl font-semibold mb-4">
          Recent Notes
        </h1>

        {notes.length === 0 ? (
          <p className="text-gray-400">No notes yet...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {notes.map((note) => (
              <div
                key={note.id}
                className="bg-white text-black rounded-xl h-48 p-4 flex flex-col justify-between"
              >
                <div>
                  <h2 className="font-bold mb-2">{note.title}</h2>
                  <p className="text-sm">{note.details}</p>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => deleteHandler(note.id)}
                  className="mt-4 bg-red-500 text-white rounded-lg py-1 hover:bg-red-600 transition"
                >
                  Delete
                </button>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default App;