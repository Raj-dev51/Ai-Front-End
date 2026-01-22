import React from "react";
import Navbar from "./components/Navbar";
import Home from "./page/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Home />
    </div>
  );
}
