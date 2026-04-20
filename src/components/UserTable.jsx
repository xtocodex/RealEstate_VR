function UserTable({ columns, data, onDelete, onAdd, addLabel }) {
  return (
    <div className="bg-white rounded-xl shadow-sm">
      
      {/* Table header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <h2 className="text-base font-semibold text-gray-800">
          {addLabel} List
        </h2>
        {onAdd && (
          <button
            onClick={onAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg transition"
          >
            + Add {addLabel}
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left">
              {columns.map((col) => (
                <th key={col} className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {col}
                </th>
              ))}
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-6 py-8 text-center text-gray-400">
                  No records found
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50 transition">
                  {columns.map((col) => (
                    <td key={col} className="px-6 py-4 text-gray-700">
                      {row[col.toLowerCase()] || '—'}
                    </td>
                  ))}
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onDelete && onDelete(row)}
                      className="text-red-500 hover:text-red-700 text-xs font-medium transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default UserTable