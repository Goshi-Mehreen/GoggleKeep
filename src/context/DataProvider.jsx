
import { createContext, useState, useEffect } from "react";

export const DataContext = createContext(null);

const DataProvider = ({ children }) => {

  // LocalStorage 
  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });

  const [archiveNotes, setArchiveNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("archiveNotes")) || [];
  });

  const [deleteNotes, setDeleteNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("deleteNotes")) || [];
  });

  
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Archive 
  useEffect(() => {
    localStorage.setItem("archiveNotes", JSON.stringify(archiveNotes));
  }, [archiveNotes]);

  // Deleted 
  useEffect(() => {
    localStorage.setItem("deleteNotes", JSON.stringify(deleteNotes));
  }, [deleteNotes]);

  return (
    <DataContext.Provider
      value={{
        notes,
        setNotes,
        archiveNotes,
        setArchiveNotes,
        deleteNotes,
        setDeleteNotes,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;