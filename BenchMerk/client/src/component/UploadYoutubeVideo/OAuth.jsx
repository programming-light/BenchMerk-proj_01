import React, { useEffect, useState } from 'react';
import axios from 'axios';

const OAuth = ({ onAuthSuccess }) => {
  const [authUrl, setAuthUrl] = useState('');

  useEffect(() => {
    const fetchAuthUrl = async () => {
      const response = await axios.get('http://localhost:5000/auth-url');
      setAuthUrl(response.data.url);
    };

    fetchAuthUrl();
  }, []);

  return (
    <div>
      <h2>Authenticate with Google</h2>
      <a href={authUrl} target="_blank" rel="noopener noreferrer">Sign in with Google</a>
    </div>
  );
};

export default OAuth;
