import { useContext } from "react";
import { Box, Grid } from "@mui/material";

import { styled } from "@mui/material/styles";
//components

import DeleteNote from "./DeleteNote";


import { DataContext } from "../../context/DataProvider";
const DrawerHeader = styled("div")(({ theme }) => ({
  ...theme.mixins.toolbar,
}));

const DeleteNotes = () => {
  const { deleteNotes } = useContext(DataContext);
  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <Box
        components="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: "100%",
        }}
      >
        <DrawerHeader />
        

        
        <Grid container style={{marginTop: 16}}>
          {deleteNotes.map(deleteNote => (
            <Grid key={deleteNote.id}>
              <DeleteNote deleteNote={deleteNote} />
            </Grid>
          ))}
        </Grid>
        

      </Box>
    </Box>
  );
};
export default DeleteNotes;
