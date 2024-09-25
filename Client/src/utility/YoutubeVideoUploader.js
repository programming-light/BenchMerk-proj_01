import { gapi } from 'gapi-script';
import { decryptDataFromStore, encryptDataAndStore } from './encryptAnDycript';
import { toast } from '@/components/ui/use-toast';

// OAuth Client ID and API Key from environment variables
const CLIENT_ID = import.meta.env.VITE_client_id;
const API_KEY = import.meta.env.VITE_Api_Key;
const SCOPES = 'https://www.googleapis.com/auth/youtube.upload';
const DISCOVERY_DOCS = ['https://www.googleapis.com/discovery/v1/apis/youtube/v3/rest'];

let tokenClient;

// Main function to handle YouTube video uploads
export const uploadVideoToYouTube = async (videoFile, title = 'Untitled Video', tags = [], visibility = 'public') => {

    try {
        // Ensure gapi client is loaded before initializing
        await new Promise((resolve) => gapi.load('client', resolve));

        // Initialize gapi client with API Key and YouTube Discovery Docs
        await gapi.client.init({
            apiKey: API_KEY,
            discoveryDocs: DISCOVERY_DOCS,
        });

        // Handle OAuth Token: Initialize token client if not already initialized
        if (!tokenClient) {
            tokenClient = google.accounts.oauth2.initTokenClient({
                client_id: CLIENT_ID,
                scope: SCOPES,
                callback: (response) => {
                    if (response.access_token) {
                        gapi.client.setToken({ access_token: response.access_token });
                        encryptDataAndStore('YtToken', response.access_token); // Store the token securely
                    } else {
                        console.error('Failed to receive OAuth token');
                    }
                }
            });
        }

        // Check if token exists in local storage, if not request a new one
        const storedToken = decryptDataFromStore('YtToken');
        if (storedToken) {
            gapi.client.setToken({ access_token: storedToken });
        } else {
            await new Promise((resolve) => {
                tokenClient.callback = resolve;
                tokenClient.requestAccessToken({ prompt: 'consent' });
            });
        }

        // Read video file as ArrayBuffer to prepare for upload
        const videoData = await readFileAsArrayBuffer(videoFile);
  
        // Create YouTube upload request payload
        const uploadRequest = {
            part: 'snippet,status',
            resource: {
                snippet: {
                    title: title || 'Untitled Video',
                    tags: [...tags, 'construction', 'engineering', 'architecture'],
                    categoryId: '28', // Category: Science & Technology
                    defaultLanguage: 'en',
                },
                status: {
                    privacyStatus: visibility, // Options: public, private, unlisted
                    madeForKids: false, // Required field by YouTube
                },
            },
            media: {
                mimeType: videoFile.type,
                body: new Blob([videoData], { type: videoFile.type }),
            },
        };

        // Make the request to upload video
        const response = await gapi.client.youtube.videos.insert(uploadRequest);

        // Handle response and display success toast
        if (response.result && response.result.id) {
            console.log('Video uploaded successfully! Video ID:', response.result.id);
            toast({ title: 'Video uploaded successfully!' });
            return response.result.id;
        } else {
            throw new Error("Error during upload: " + response.result.error.message);
        }
    } catch (error) {
        console.error('Error during YouTube upload:', error);

        // Handle specific error messages (e.g., quota limits, authentication errors)
        const errorMessage = error?.result?.error?.message || 'Unknown error';
        if (errorMessage.includes('quota')) {
            toast({ title: 'You have reached the YouTube API quota limit!', variant: 'destructive' });
        } else {
            toast({ description: `Error uploading video: ${errorMessage}`, variant: 'destructive' });
        }

        // Handle token invalidation
        if (error?.error === 'invalid_token') {
            localStorage.removeItem('YtToken');  // Clear invalid token
            tokenClient.requestAccessToken({ prompt: 'consent' });  // Request new token
        }
    }
};

// Helper function to read the video file as an ArrayBuffer
const readFileAsArrayBuffer = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
        reader.readAsArrayBuffer(file);
    });
};
