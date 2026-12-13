import { BrowserRouter, useLocation } from "react-router-dom";
import { ThemeProvider } from "./components/themeProvider";
import Router from "./router";
import Base from "./modules/layouts/base";


function Contenue() {
  const location = useLocation();
  const isLoggedIn = Boolean(localStorage.getItem("access_token"));
  const isAuthRoute = ["/login", "/inscription"].includes(location.pathname);

  return (
    <>
      {isLoggedIn && !isAuthRoute ? <Base /> : <Router />}
    </>
  );
}
function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Contenue />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
