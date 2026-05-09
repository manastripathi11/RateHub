import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const [stores, setStores] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [myRatings, setMyRatings] = useState({});
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchStores();
    if (user) {
      fetchMyRatings();
    }
  }, [user]);

  const fetchStores = async () => {
    try {
      const res = await api.get('/stores');
      setStores(res.data);
    } catch (err) {
      console.log('Error fetching stores', err);
    }
  };

  const fetchMyRatings = async () => {
    try {
      const res = await api.get('/ratings/me');
      const ratingsMap = {};
      res.data.forEach(r => {
        ratingsMap[r.storeId] = r.rating;
      });
      setMyRatings(ratingsMap);
    } catch (err) {
      console.log('Error fetching my ratings', err);
    }
  };

  const handleRate = async (storeId, rating) => {
    try {
      await api.post('/ratings', { storeId, rating });
      fetchStores();
      fetchMyRatings();
    } catch (err) {
      alert('Failed to submit rating. Please try again.');
    }
  };

  const filteredStores = stores.filter(store => 
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Stores</h1>
        <input 
          type="text" 
          placeholder="Search stores by name or address..." 
          className="border rounded p-2 w-64"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {!user && (
        <div className="bg-yellow-100 p-4 rounded mb-6 text-yellow-800">
          Please log in to view stores and submit ratings.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStores.map(store => (
          <div key={store.id} className="bg-white p-6 border rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-2">{store.name}</h3>
            <p className="text-gray-600 mb-4 h-12 overflow-hidden">{store.address}</p>
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold text-blue-600">
                Avg Rating: {store.averageRating ? Number(store.averageRating).toFixed(1) : 'No ratings yet'}
              </span>
            </div>
            
            {user && (
              <div className="border-t pt-4 mt-2">
                <p className="text-sm mb-2 text-gray-700">Your Rating:</p>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map(num => (
                    <button
                      key={num}
                      onClick={() => handleRate(store.id, num)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center border
                        ${myRatings[store.id] === num ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'}
                      `}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
