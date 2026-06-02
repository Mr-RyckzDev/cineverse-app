import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";

import Home from "../pages/Home";
import Watchlist from "../pages/Watchlist";
import Profile from "../pages/Profile";
import EditProfile from "../pages/EditProfile";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />
        
        <Route
  path="/home"
  element={<Home />}
/>

<Route
  path="/watchlist"
  element={<Watchlist />}
/>

<Route
  path="/profile"
  element={<Profile />}
/>

<Route
  path="/profile/edit"
  element={<EditProfile />}
/>
      </Routes>
    </BrowserRouter>
  );
}