export default function SectionCard({ title, children }) {
  return (
    <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 w-full">
      <h3 className="text-white text-lg font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}
