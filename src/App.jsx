import React from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home/Home";
import Layout from "./components/Layout/Layout";
import Pizzas from "./pages/Pizzas/Pizzas";
import Details from "./pages/Details/Details";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<Layout />}>
          <Route path="/pizzas" element={<Pizzas />} />
          <Route path="/details/:id" element={<Details />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
