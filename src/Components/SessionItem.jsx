export default function SessionItem({ device, location, status, onRevoke }) {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 bg-gray-800 rounded-xl">

      <div>
        <p className="text-white font-semibold">{device}</p>
        <p className="text-gray-400 text-sm">{location}</p>
        {status && (
          <p className="text-green-400 text-sm">{status}</p>
        )}
      </div>

      {onRevoke && (
        <button
          className="text-gray-400 hover:text-red-400 mt-3 sm:mt-0"
          onClick={onRevoke}
        >
          Revoke
        </button>
      )}
    </div>
  );
}
