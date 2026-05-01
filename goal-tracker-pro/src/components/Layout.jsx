import { Box } from "@mui/material";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <Box>
      <Navbar />
      <Box sx={{ padding: 3 }}>{children}</Box>
    </Box>
  );
}

export default Layout;