export default function Sidebar() {
  const menu = [
    "Profile Info",
    "Login & Security",
    "Notifications",
    "Billing",
    "Integrations",
  ];

  return (
    <aside className="bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-6">

      {/* Profile */}
      <div className="flex items-center space-x-4">
        <img
          src="https://i.pravatar.cc/100?img=12"
          className="w-12 h-12 rounded-full"
        />
        <div>
          <h2 className="text-white font-semibold">John Doe</h2>
          <p className="text-gray-400 text-sm">Premium Candidate</p>
        </div>
      </div>

      {/* Sidebar Menu */}
      <nav className="space-y-3">
        {menu.map((item) => (
          <button
            key={item}
            className={`w-full text-left px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition ${
              item === "Login & Security" ? "bg-gray-800 text-white" : ""
            }`}
          >
            {item}
          </button>
        ))}
      </nav>

      <button className="text-red-400 hover:underline">Log Out</button>
    </aside>
  );
}
