import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./components/themeProvider";
import Router from "./router";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
