import React, { useState, useEffect } from 'react';
import api from '../services/api';

const StoreOwnerDashboard = () => {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/stores/owner-dashboard');
      setStores(res.data);
    } catch (err) {
      console.log('Error fetching owner dashboard', err);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Store Owner Dashboard</h1>

      {stores.length === 0 ? (
        <div className="bg-white p-6 rounded shadow-sm text-center">
          <p className="text-gray-600">You don't own any stores yet.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {stores.map(store => (
            <div key={store.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex justify-between items-center mb-4 border-b pb-4">
                <div>
                  <h2 className="text-2xl font-bold">{store.name}</h2>
                  <p className="text-gray-600 mt-1">{store.address}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Average Rating</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {store.averageRating ? Number(store.averageRating).toFixed(1) : 'N/A'}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Recent Ratings</h3>
                {store.ratings && store.ratings.length > 0 ? (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                        <th className="p-3">User Name</th>
                        <th className="p-3">User Email</th>
                        <th className="p-3 text-center">Rating given</th>
                      </tr>
                    </thead>
                    <tbody>
                      {store.ratings.map((rating, idx) => (
                        <tr key={idx} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="p-3">{rating.user?.name || 'Anonymous'}</td>
                          <td className="p-3">{rating.user?.email || 'N/A'}</td>
                          <td className="p-3 text-center font-semibold">{rating.rating} / 5</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-gray-500 text-sm">No ratings received yet.</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StoreOwnerDashboard;
