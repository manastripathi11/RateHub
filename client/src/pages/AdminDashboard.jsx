import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const [activeTab, setActiveTab] = useState('users'); // 'users' or 'stores'

  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'user' });
  const [newStore, setNewStore] = useState({ name: '', address: '', ownerId: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const statsRes = await api.get('/users/stats');
      setStats(statsRes.data);

      const usersRes = await api.get('/users');
      setUsers(usersRes.data);

      const storesRes = await api.get('/stores');
      setStores(storesRes.data);
    } catch (err) {
      console.log('Error fetching admin data', err);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await api.post('/users', newUser);
      setNewUser({ name: '', email: '', password: '', address: '', role: 'user' });
      fetchData();
      alert('User added successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding user');
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await api.post('/stores', newStore);
      setNewStore({ name: '', address: '', ownerId: '' });
      fetchData();
      alert('Store added successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding store');
    }
  };

  const owners = users.filter(u => u.role === 'store_owner');

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow border-l-4 border-blue-500">
          <h3 className="text-gray-500 text-sm font-semibold uppercase">Total Users</h3>
          <p className="text-3xl font-bold">{stats.totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-green-500">
          <h3 className="text-gray-500 text-sm font-semibold uppercase">Total Stores</h3>
          <p className="text-3xl font-bold">{stats.totalStores}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-purple-500">
          <h3 className="text-gray-500 text-sm font-semibold uppercase">Total Ratings</h3>
          <p className="text-3xl font-bold">{stats.totalRatings}</p>
        </div>
      </div>

      <div className="flex border-b mb-6">
        <button 
          className={`px-4 py-2 font-semibold ${activeTab === 'users' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('users')}
        >
          Manage Users
        </button>
        <button 
          className={`px-4 py-2 font-semibold ${activeTab === 'stores' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
          onClick={() => setActiveTab('stores')}
        >
          Manage Stores
        </button>
      </div>

      {activeTab === 'users' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white p-6 rounded shadow border">
            <h3 className="text-xl font-bold mb-4">Add New User</h3>
            <form onSubmit={handleAddUser} className="space-y-4">
              <input type="text" placeholder="Name" className="w-full border p-2 rounded" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} required minLength={20} maxLength={60} />
              <input type="email" placeholder="Email" className="w-full border p-2 rounded" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} required />
              <input type="password" placeholder="Password" className="w-full border p-2 rounded" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} required />
              <input type="text" placeholder="Address" className="w-full border p-2 rounded" value={newUser.address} onChange={e => setNewUser({...newUser, address: e.target.value})} />
              <select className="w-full border p-2 rounded" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                <option value="user">User</option>
                <option value="store_owner">Store Owner</option>
                <option value="admin">Admin</option>
              </select>
              <button className="w-full bg-blue-600 text-white p-2 rounded">Add User</button>
            </form>
          </div>
          <div className="lg:col-span-2 bg-white p-6 rounded shadow border overflow-auto">
            <h3 className="text-xl font-bold mb-4">All Users</h3>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="border-b">
                    <td className="p-2">{u.name}</td>
                    <td className="p-2">{u.email}</td>
                    <td className="p-2">{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'stores' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white p-6 rounded shadow border">
            <h3 className="text-xl font-bold mb-4">Add New Store</h3>
            <form onSubmit={handleAddStore} className="space-y-4">
              <input type="text" placeholder="Store Name" className="w-full border p-2 rounded" value={newStore.name} onChange={e => setNewStore({...newStore, name: e.target.value})} required />
              <input type="text" placeholder="Address" className="w-full border p-2 rounded" value={newStore.address} onChange={e => setNewStore({...newStore, address: e.target.value})} required />
              <select className="w-full border p-2 rounded" value={newStore.ownerId} onChange={e => setNewStore({...newStore, ownerId: e.target.value})} required>
                <option value="">Select Owner</option>
                {owners.map(o => (
                  <option key={o.id} value={o.id}>{o.name}</option>
                ))}
              </select>
              <button className="w-full bg-green-600 text-white p-2 rounded">Add Store</button>
            </form>
          </div>
          <div className="lg:col-span-2 bg-white p-6 rounded shadow border overflow-auto">
            <h3 className="text-xl font-bold mb-4">All Stores</h3>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2">Name</th>
                  <th className="p-2">Address</th>
                  <th className="p-2">Avg Rating</th>
                </tr>
              </thead>
              <tbody>
                {stores.map(s => (
                  <tr key={s.id} className="border-b">
                    <td className="p-2">{s.name}</td>
                    <td className="p-2">{s.address}</td>
                    <td className="p-2">{s.averageRating ? Number(s.averageRating).toFixed(1) : 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
