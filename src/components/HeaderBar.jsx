import * as React from "react";
import { styled,} from "@mui/material/styles";
import {AppBar, Toolbar, Typography,IconButton} from "@mui/material";
import { Menu } from "@mui/icons-material";
import logo from "../assets/google-Keep.png";
 

const Header = styled(AppBar)`
  z-index: 1201;
  background-color: #fff;
  height: 70px;
  box-shadow: inset 0 -1px 0 0 #dadce0;
`;

const Heading = styled(Typography)`
color:#5f6368;
font-size: 24px;
margin-left: 15px;`

const HeaderBar = ({ open, handleDrawer }) => {
  return (
    <Header open={open}>
      <Toolbar>
        <IconButton
          onClick={handleDrawer}
          edge="start"
          sx={{
            marginRight: '20px'
          }}
        >
          <Menu/>
        </IconButton>
        <img src={logo} alt="Logo" style={{ width: "40px", height: "40px", marginRight: "10px" }} />
        <Heading >
          Keep
        
      </Heading>
      </Toolbar>
    </Header>
  );
};

export default HeaderBar;
