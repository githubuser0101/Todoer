import React, { useState } from "react";
import { MdDelete } from "react-icons/md";
import { BiMessageSquareEdit } from "react-icons/bi";
import ToDoPopup from "./ToDoPopup";

function Todos({
  notes,
  setNotes,
  setAddNotePopup,
  noteText,
  setNoteText,
  updatingNote,
  setUpdatingNote,
  closePopup,
  setUpdateItemId
}) {

  const handleDeleteNote = function (noteId) {
    setNotes(notes.filter((note) => note.id !== noteId));
  };

  const handleUpdateNote = function (noteId, itemText) {
    setUpdateItemId(noteId)
    setUpdatingNote(true);
    // console.log(updatingNote, "setupdating inside totos")
    setAddNotePopup(true);
    setNoteText(itemText)
  };

  return (
    <div>
      {notes.map((note) => {
        return (
          <div
            key={note.id}
            className="flex justify-between items-center gap-2 w-[80%] max-w-[400px] mt-10 mx-auto bg-white rounded-[15px] mb-2 border-2 border-gray-300"
          >
            <p className="text-black list-none py-5 text-left pl-2.5 leading-[150%]">
              {note.text}
            </p>
            <div className="flex gap-2">
              <div
                className=""
                onClick={() => handleUpdateNote(note.id, note.text)}
              >
                <BiMessageSquareEdit size={34} />
              </div>
              <div className="" onClick={() => handleDeleteNote(note.id)}>
                <MdDelete size={34} />
              </div>
            </div>
          </div>
        );
      })}

    </div>
  );
}

export default Todos;
