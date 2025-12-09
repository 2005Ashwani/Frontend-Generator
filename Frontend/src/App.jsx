import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import CodeVisualizer from "./components/VisualEditor";
import "./App.css";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";
import { useSelector, useDispatch } from "react-redux";
import { checkAuth } from "./redux/AuthanticationSlice";

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    // Check if user is already authenticated on app load
    dispatch(checkAuth());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={isAuthenticated ? <Dashboard /> : <Auth />}
        ></Route>
        <Route
          path="/login&register"
          element={ <Auth />}
        ></Route>
        <Route
          path="/CodeVisualizer"
          element={isAuthenticated ? <CodeVisualizer /> : <Auth />}
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
