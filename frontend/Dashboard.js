import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../App';

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const { token, logout } = useContext(AuthContext);

  useEffect(() => {
    axios.get('http://localhost:5000/api/sweets', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setSweets(res.data));
  }, [token]);

  const purchase = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/sweets/${id}/purchase?quantity=1`, {}, { headers: { Authorization: `Bearer ${token}` } });
      // Refresh list
      window.location.reload();
    } catch (e) { alert('Out of stock!'); }
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={logout}>Logout</button>
      <h2>Sweets</h2>
      <ul style={{ listStyle: 'none' }}>
        {sweets.map(sweet => (
          <li key={sweet.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h3>{sweet.name} ({sweet.category}) - ${sweet.price}</h3>
            <p>Stock: {sweet.quantity}</p>
            <button onClick={() => purchase(sweet.id)} disabled={sweet.quantity === 0}>
              {sweet.quantity > 0 ? 'Purchase' : 'Out of Stock'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}