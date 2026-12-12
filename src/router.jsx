import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./modules/auth/pages/login.tsx";
import Inscription from "./modules/auth/pages/inscription.tsx";
import AuthLayout from "./modules/auth/components/authLayout.tsx";

function Router() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/inscription" element={<Inscription />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default Router;
