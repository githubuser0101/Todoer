import { useEffect, useState } from "react";
import ToDoPopup from "./ToDoPopup";
import Todos from "./Todos";

function Homepage() {
  const [addNotePopup, setAddNotePopup] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [updatingNote, setUpdatingNote] = useState(false);
  const [updateItemId, setUpdateItemId] = useState(null);

  const [notes, setNotes] = useState(() => {
    const savedLocally = localStorage.getItem("notes");
    return savedLocally ? JSON.parse(savedLocally) : [];
  });

  function closePopup() {
    setAddNotePopup(false);
    setUpdatingNote(false);
    setNoteText("");
    setUpdateItemId(null)
  }

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="bg-[#A7C1A8] min-h-screen h-auto min-w-screen">
      <h1 className="text-[#000000] text-5xl font-bold pt-[20px]">Todoer</h1>
      <Todos
        notes={notes}
        setNotes={setNotes}
        setAddNotePopup={setAddNotePopup}
        noteText={noteText}
        setNoteText={setNoteText}
        updatingNote={updatingNote}
        setUpdatingNote={setUpdatingNote}
        closePopup={closePopup}
        setUpdateItemId={setUpdateItemId}
      />

      <div className="fixed left-[50%] translate-x-[-50%] bottom-[85px] shadow-lg hover:scale-[1.05] transition-all duration-300">
        <button
          className="px-[40px] py-[15px] bg-[#63A361] rounded-[15px] cursor-pointer"
          onClick={() => setAddNotePopup(true)}
        >
          <p className="font-semibold text-[24px] text-white">Add Note</p>
        </button>
      </div>

      {addNotePopup && (
        <ToDoPopup
          notes={notes}
          closePopup={closePopup}
          setNotes={setNotes}
          setNoteText={setNoteText}
          noteText={noteText}
          updatingNote={updatingNote}
          setUpdatingNote={setUpdatingNote}
          updateItemId={updateItemId}
        />
      )}
    </div>
  );
}

export default Homepage;
