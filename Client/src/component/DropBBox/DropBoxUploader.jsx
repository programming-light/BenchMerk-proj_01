
import React, { useEffect, useState } from 'react';
import { Dropbox } from 'dropbox';
import { useSelector } from 'react-redux';

const DropboxUploader = () => {
  const {dropBoxStatus} = useSelector((state)=>state.dropBoxSlice)

  
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFileChange = (event) => {
    console.log("🚀 ~ handleFileChange ~ event:", event)
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    
      console.log("🚀 ~ handleUpload ~ file:", file)
    if (!file) {
      setMessage('Please select a file first.');
      return;
    }

    const ACCESS_TOKEN = 'sl.B3lol9zlem9Um88cNHQTz-3iDl8Lsq22B6_tR__24zOwq4fGvclieJLMDSrkqoLB7B9Argf2gzPEUZjkJ_Zz7Rv5hu-hTTLBcxbwPAJgu9D7KFlo0VJeoKVcqB3nzPseR9ZxosIuTeR3';
    const dbx = new Dropbox({ accessToken: ACCESS_TOKEN });

    try {
      const response = await dbx.filesUpload({
        path: `/${file.name}`,
        contents: file,
      });
      console.log(response)
      setMessage(`File uploaded successfully: ${response.result.name}`);
    } catch (error) {
      setMessage(`Error uploading file: ${error.message}`);
    }
  };

  const handleAuth = () => {
    const CLIENT_ID = 'l08ecx3avfenzno';
    const REDIRECT_URI = 'http://localhost:5173/dashboard';
    const authUrl = `https://www.dropbox.com/oauth2/authorize?client_id=${CLIENT_ID}&response_type=token&redirect_uri=${REDIRECT_URI}`;
   `https://www.dropbox.com/oauth2/authorize?client_id=l08ecx3avfenzno&response_type=token&redirect_uri=http://localhost:5173/dashboard`
    window.location.href = authUrl;
};

useEffect(()=>{
 if(!dropBoxStatus)  handleAuth()
},[dropBoxStatus === false])
  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      <button className='btn-primary' onClick={handleUpload}>Upload to Dropbox</button>
      <p>{message}</p>
    </div>
  );
};

export default DropboxUploader;
