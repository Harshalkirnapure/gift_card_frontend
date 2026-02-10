import React, { useEffect, useState } from "react";
import { fetchMalls } from "../api";

export default function MallDashboard() {
  const [malls, setMalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchMalls()
      .then((res) => {
        setMalls(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch malls");
        setLoading(false);
      });
  }, []);

  // Filter malls based on search input
  const filteredMalls = malls.filter((mall) => {
    const query = search.toLowerCase();
    return (
      mall.mallName.toLowerCase().includes(query) ||
      mall.city.toLowerCase().includes(query) ||
      mall.state.toLowerCase().includes(query) ||
      mall.products.some((p) => p.brandName.toLowerCase().includes(query))
    );
  });

  if (loading) {
    return (
      <div className="p-6 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading malls...</p>
      </div>
    );
  }

  if (error) {
    return <div className="p-6 text-red-500">{error}</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gift Card Availability Dashboard</h1>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search by mall, city, state, or brand..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-1/3 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {filteredMalls.length === 0 ? (
        <p className="text-gray-500">No malls found matching your search.</p>
      ) : (
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Mall Name</th>
              <th className="border px-4 py-2">City</th>
              <th className="border px-4 py-2">State</th>
              <th className="border px-4 py-2">Brands Found</th>
            </tr>
          </thead>
          <tbody>
            {filteredMalls.map((mall, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{mall.mallName}</td>
                <td className="border px-4 py-2">{mall.city}</td>
                <td className="border px-4 py-2">{mall.state}</td>
                <td className="border px-4 py-2">
                  {mall.products.length} brands
                  <ul className="list-disc ml-6">
                    {mall.products.map((p, i) => (
                      <li key={i}>
                        {p.brandName} ({p.storeName})
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
