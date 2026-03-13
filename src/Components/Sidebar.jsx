import { useState } from "react";
import { FaBars } from "react-icons/fa";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-[60] p-3 bg-gray-800 text-white rounded-lg shadow-lg"
      >
        <FaBars size={20} />
      </button>

      {/* BACKDROP (mobile only) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-[50] md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          bg-[#0f172a] text-gray-200 w-64 shrink-0
          h-full md:static md:translate-x-0 md:block
          fixed top-0 left-0 z-[70] p-6
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Close Button Mobile */}
        <button
          onClick={() => setOpen(false)}
          className="md:hidden absolute top-4 right-4 text-gray-400 text-xl"
        >
          ✕
        </button>

        {/* Profile */}
        <div className="flex flex-col items-center mb-8">
          <img
            src="https://i.pravatar.cc/100"
            className="w-16 h-16 rounded-full"
          />
          <h2 className="mt-3 font-semibold">John Doe</h2>
          <p className="text-sm text-gray-400">Premium Candidate</p>
        </div>

        {/* Menu */}
        <nav className="space-y-4">
          <NavItem text="Profile Info" />
          <NavItem text="Login & Security" active />
          <NavItem text="Notifications" />
          <NavItem text="Billing" />
          <NavItem text="Integrations" />
          <p className="text-red-400 cursor-pointer hover:text-red-500 pt-2">
            Log Out
          </p>
        </nav>
      </aside>
    </>
  );
}

function NavItem({ text, active }) {
  return (
    <p
      className={`cursor-pointer px-3 py-2 rounded-md ${
        active ? "bg-gray-700" : "hover:bg-gray-800"
      }`}
    >
      {text}
    </p>
  );
}
