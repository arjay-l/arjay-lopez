'use client'

import { BrowserRouter, Route, Routes } from "react-router-dom";
import ArjayLopez from "./pages/ArjayLopez";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ArjayLopez />} />

        <Route path="*" element={<ArjayLopez />} />
      </Routes>
    </BrowserRouter>
  );
}
