import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./modules/auth/pages/login.tsx";
import Inscription from "./modules/auth/pages/inscription.tsx";
import AuthLayout from "./modules/auth/components/authLayout.tsx";
import Home from "./modules/home/pages/home.tsx";

function Router() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/inscription" element={<Inscription />} />
      </Route>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default Router;
