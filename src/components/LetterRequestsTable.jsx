import React from "react";

const LetterRequestsTable = ({ requests }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-gray-700 text-sm">
          <tr>
            <th className="px-4 py-2 text-left  font-medium">S No</th>
            <th className="px-3 py-2 text-left font-medium ">Name</th>
            <th className="px-3 py-2 text-left font-medium ">Department</th>
            <th className="px-3 py-2 text-left font-medium ">System IP</th>
            <th className="px-3 py-2 text-left font-medium ">Date</th>
            <th className="px-3 py-2 text-left font-medium ">Faculty ID</th>
            <th className="px-3 py-2 text-left font-medium ">Reason</th>
            <th className="px-3 py-2 text-left font-medium ">Authorization</th>
            <th className="px-3 py-2 text-left font-medium ">Letter Title</th>
            <th className="px-3 py-2 text-left font-medium ">Uploaded By</th>
            <th className="px-3 py-2 text-left font-medium ">Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 ? (
            <tr>
              <td colSpan="11" className="text-center px-3 py-4 text-gray-500">
                No requests found
              </td>
            </tr>
          ) : (
            requests.map((req, index) => (
              <tr
                key={index}
                className="border-t border-gray-200 hover:bg-gray-50 transition-colors duration-150"
              >
                <td className="px-3 py-2 text-sm text-gray-700">{index + 1}</td>
                <td className="px-3 py-2 text-sm text-gray-700">{req.name || "—"}</td>
                <td className="px-3 py-2 text-sm text-gray-700">{req.department || "—"}</td>
                <td className="px-3 py-2 text-sm text-gray-700">{req.systemIP || "—"}</td>
                <td className="px-3 py-2 text-sm text-gray-700">
                  {req.date ? new Date(req.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                </td>
                <td className="px-3 py-2 text-sm text-gray-700">{req.facultyID || "—"}</td>
                <td className="px-3 py-2 text-sm text-gray-700">{req.reason || "—"}</td>
                <td className="px-3 py-2 text-sm text-gray-700">{req.authorization ? "Yes" : "No"}</td>
                <td className="px-3 py-2 text-sm text-gray-700">{req.letterTitle || "—"}</td>
                <td className="px-3 py-2 text-sm text-gray-700">{req.uploadedBy || "—"}</td>
                <td className="px-3 py-2 text-sm text-gray-700 space-x-2">
                  <button className="text-blue-600 hover:underline" onClick={() => handleView(req)}>View</button>
                  <button className="text-red-600 hover:underline" onClick={() => handleDelete(req.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LetterRequestsTable;


//,,app.jsx