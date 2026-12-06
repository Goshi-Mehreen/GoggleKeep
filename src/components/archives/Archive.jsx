import { Card, CardContent, CardActions, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

import UnarchiveOutlined from "@mui/icons-material/UnarchiveOutlined";
import { DeleteOutlined as Delete } from "@mui/icons-material";
import { useContext } from "react";
import { DataContext } from "../../context/DataProvider";

const StyledCard = styled(Card)`
  width: 240px;
  margin: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
  border-radius: 8px;
`;
const Archive = ({ note }) => {
  const { archiveNotes, setNotes, setArchiveNotes, setDeleteNotes } =
    useContext(DataContext);

  const UnarchiveNote = (note) => {
    const updatedNotes = archiveNotes.filter((data) => data.id !== note.id);
    setArchiveNotes(updatedNotes);
    setNotes((prevArr) => [note, ...prevArr]);
  };
  const deleteNote = (note) => {
    const updatedNotes = archiveNotes.filter((data) => data.id !== note.id);
    setArchiveNotes(updatedNotes);
    setDeleteNotes((prevArr) => [note, ...prevArr]);
  };

  return (
    <StyledCard>
      <CardContent>
        <Typography>{note.heading}</Typography>
        <Typography>{note.text}</Typography>
      </CardContent>

      <CardActions>

        <Delete
          fontSize="small"
          //style={{ marginLeft: 'auto' }}
          onClick={() => deleteNote(note)}
        /> 
        <UnarchiveOutlined
          fontSize="small"
          style={{ marginLeft: "auto" }}
          onClick={() => UnarchiveNote(note)}
        />
        
      </CardActions>
    </StyledCard>
  );
};
export default Archive;
