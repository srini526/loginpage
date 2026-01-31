export default function Toggle({ enabled, onChange }) {
  return (
    <label className="inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={enabled}
        onChange={onChange}
        className="hidden"
      />
      <span
        className={`w-11 h-6 flex items-center rounded-full p-1 transition ${
          enabled ? "bg-blue-500" : "bg-gray-700"
        }`}
      >
        <span
          className={`w-4 h-4 bg-white rounded-full transform transition ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </span>
    </label>
  );
}
