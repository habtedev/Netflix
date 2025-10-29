// src/components/Layout/Layout.jsx
import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      <main style={{ paddingTop: "80px", minHeight: "80vh" }}>
        {children}
      </main>
      <Footer />
    </>
  );
};

export default Layout;
