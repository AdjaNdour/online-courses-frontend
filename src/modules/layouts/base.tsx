import Router from "../../router";
import { User, UserConnect } from "../auth/auth.interfaces";
import Aside from "./aside";
import Header from "./header";

function Base() {

  const user: UserConnect | null = JSON.parse(
    localStorage.getItem("user") || "null",
  );  

  if (!user) return null;

  return (
    <div className="min-h-screen bg-white">
      <Aside {...user} />
      <main className="ml-[248px] min-h-screen bg-white px-[38px] pb-12 max-md:ml-[72px] max-md:px-[25px] max-sm:ml-0 max-sm:px-4 max-sm:pb-[85px]" id="accueil" >
        <Header {...user} />
        <Router />
      </main>
    </div>
  );
}

export default Base;
