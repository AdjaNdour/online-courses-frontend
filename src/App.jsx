import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./components/themeProvider";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <main className="min-h-screen grid place-items-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold">Let&apos;s Work</h1>
            <p className="mt-2 text-sm text-white/70">Online Courses Platform</p>
          </div>
        </main>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
