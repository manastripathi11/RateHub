import React, { useState } from 'react';
import api from '../services/api';

const UpdatePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/update-password', { currentPassword, newPassword });
      setMsg('Password updated successfully');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error updating password');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 border rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-6 text-center">Update Password</h2>
      {msg && <p className="mb-4 text-sm text-center font-medium text-blue-600">{msg}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Current Password</label>
          <input 
            type="password" 
            className="w-full border rounded p-2"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required 
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">New Password</label>
          <input 
            type="password" 
            className="w-full border rounded p-2"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required 
            pattern="^(?=.*[A-Z])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,16}$"
            title="8-16 chars, one uppercase, one special character"
          />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdatePassword;
