import React from "react";
import { Box, Container } from "@mui/material";
import Header from "../Header/Header";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Global Header */}
      <Header />
      {/* Main Content */}
      <Container
        component="main"
        sx={{
          flexGrow: 1,
          marginTop: "80px",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {children}
      </Container>
    </Box>
  );
};

export default Layout;
