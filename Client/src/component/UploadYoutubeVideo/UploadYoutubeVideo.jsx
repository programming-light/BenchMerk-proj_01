// src/UploadVideo.js
import React, { useState } from 'react';
import axios from 'axios';
import OAuth from './OAuth';

const UploadVideo = () => {
  const [videoFile, setVideoFile] = useState(null);
  const [accessToken, setAccessToken] = useState('');

  const handleFileChange = (event) => {
    setVideoFile(event.target.files[0]);
  };
  const handleUpload = async () => {
    if (!videoFile || !accessToken) {
      alert('Please select a video file and sign in first.');
      return;
    }
  
    const formData = new FormData();
    formData.append('video', videoFile);
    formData.append('accessToken', accessToken);
  
    try {
      const response = await fetch('http://localhost:5000/upload', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
  
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
  
      const data = await response.json();
      console.log('Video uploaded successfully:', data);
    } catch (error) {
      console.error('Error uploading video:', error);
    }
  };
  

  return (
    <div>
      <h2>Upload Video to YouTube</h2>
      <OAuth onAuthSuccess={(token) => setAccessToken(token)} />
      <input type="file" accept="video/*" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload Video</button>
    </div>
  );
};

export default UploadVideo;
