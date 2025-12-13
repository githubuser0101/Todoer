import { useState } from "react";
import { RxCross1 } from "react-icons/rx";

function ToDoPopup({
  notes,
  closePopup,
  setNotes,
  noteText,
  setNoteText,
  updatingNote,
  setUpdatingNote,
  updateItemId,
}) {
  console.log(updatingNote, "updaign note in todopopopu");
  function handleNoteSave() {
    if (noteText === "") return;
    setNotes((prevNotes) => [{ id: Date.now(), text: noteText }, ...prevNotes]);
    setNoteText("");
    closePopup();
  }

  function handleNoteUpdate() {
    notes.map((note) => {
      if (note.id === updateItemId) {
        note.text = noteText;
      }
    });
    setNoteText("")
    closePopup();
  }

  return (
    <div
      className="fixed inset-0 bg-black/30 flex items-start justify-center pt-[20px]"
      onClick={closePopup}
    >
      <div
        className="relative mx-auto p-[40px] bg-[#63A361] rounded-[15px] w-fit mt-[100px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute right-[20px] top-[20px] cursor-pointer"
          onClick={() => closePopup()}
        >
          <RxCross1 />
        </button>
        <p className="min-w-[400px] min-h-[300px] bg-white rounded-[15px] bg-red">
          <textarea
            name=""
            id=""
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Enter your note here"
            className="w-[80%] h-[200px] p-[20px] rounded-[15px] border-2 border-gray-300 outline-none m-6 mt-10"
          ></textarea>
        </p>
        <button
          className="text-bold text-[24px] px-[20px] py-[10px] text-white cursor-pointer"
          onClick={updatingNote ? handleNoteUpdate : handleNoteSave}
        >
          {updatingNote ? "update" : "save"}
        </button>
      </div>
    </div>
  );
}

export default ToDoPopup;
