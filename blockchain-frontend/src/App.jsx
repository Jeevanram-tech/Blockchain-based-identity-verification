/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import Student from "./pages/Student";
import Institution from "./pages/Institution";
import Recruiter from "./pages/Recruiter";
import Developer from "./pages/Developer";
import {
  GraduationCap,
  Building2,
  UserCheck,
  ShieldCheck,
  Settings
} from "lucide-react";
import { getWallet } from "./utils/wallet";
import { ADMIN_ADDRESS } from "./utils/constants";


export default function App() {
  const [active, setActive] = useState("student");
  const [open, setOpen] = useState(true);

  const [isAdmin, setIsAdmin] = useState(false);

useEffect(() => {
  async function checkAdmin() {
    try {
      const wallet = await getWallet();
      setIsAdmin(wallet === ADMIN_ADDRESS);
    } catch {
      // ignore
    }
  }
  checkAdmin();
}, []);

  const menu = (id, label, icon) => (
    <button
      onClick={() => setActive(id)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl w-full transition
        ${active === id
          ? "bg-white text-black shadow-lg"
          : "text-gray-300 hover:bg-white/10"
        }`}
    >
      <span className="text-xl">{icon}</span>
      {open && <span className="font-medium">{label}</span>}
    </button>
  );

  return (
    <>
      <div className="blockchain-bg" />

      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`glass p-4 transition-all duration-300 ${
            open ? "w-64" : "w-20"
          }`}
        >
          <div className="flex justify-between items-center mb-10">
            {open && <h1 className="text-xl font-bold"><ShieldCheck /> Identity Chain</h1>}
            <button onClick={() => setOpen(!open)}>☰</button>
          </div>

          <div className="space-y-3">
            {menu("student", "Student Identity", <GraduationCap />)}
            {menu("institution", "Institution Panel", <Building2 />)}
            {menu("recruiter", "Recruiter Verify", <UserCheck />)}
            {isAdmin && menu("developer", "Developer Settings", <Settings />)}
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 flex justify-center items-center p-10">
          <div className="glass w-130 rounded-3xl p-8">
            {active === "student" && <Student />}
            {active === "institution" && <Institution />}
            {active === "recruiter" && <Recruiter />}
            {active === "developer" && <Developer />}
          </div>
        </main>
      </div>
    </>
  );
}
