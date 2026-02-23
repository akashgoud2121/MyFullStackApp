import React, { useState, useEffect } from 'react';
import axios from 'axios';

// This pulls from your Vercel Environment Variables
const API_BASE_URL = process.env.REACT_APP_API_URL;

function App() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Fetch initial count on load
  useEffect(() => {
    axios.get(`${API_BASE_URL}/api/count`)
      .then(res => setCount(res.data.count))
      .catch(err => console.error("Error fetching count:", err));
  }, []);

  const handleButtonClick = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/api/click`);
      setCount(res.data.count);
    } catch (err) {
      alert("Backend on AWS is likely sleeping or unreachable!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Vercel + AWS Fullstack</h1>
      <p>Current Database Count: <strong>{count}</strong></p>
      
      <button 
        onClick={handleButtonClick} 
        disabled={loading}
        style={styles.button}
      >
        {loading ? "Saving..." : "Increment AWS Postgres"}
      </button>

      <div style={styles.footer}>
        <small>Connected to: {API_BASE_URL}</small>
      </div>
    </div>
  );
}

const styles = {
  container: { textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' },
  button: { padding: '15px 30px', fontSize: '18px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' },
  footer: { marginTop: '50px', color: '#666' }
};

export default App;