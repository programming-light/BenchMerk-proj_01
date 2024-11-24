import React from 'react';
import ReactPlayer from 'react-player/youtube';

const VideoPlayer = ({ project_video }) => {
    const videoOptions = {
        playing: true, // Auto-play the video
        muted: true, // Mute the video
        controls: true, // Show controls
        width: '100%',
        height: '100%',
        config: {
            youtube: {
                playerVars: {
                    autoplay: 1, // Auto-play video
                    mute: 1, // Mute the video
                    rel: 0, // Disable related videos (now limits to same channel, but no guarantee for complete removal)
                    modestbranding: 1, // Remove YouTube branding from the video player
                    showinfo: 0, // Remove video info (title, uploader)
                    iv_load_policy: 3, // Remove annotations (info cards)
                    fs: 0, // Disable fullscreen button
                    cc_load_policy: 0, // Disable closed captions
                    enablejsapi: 1, // Enable JavaScript API for control
                    disablekb: 1, // Disable keyboard controls
                    fullscreen:1,
                }
            }
        }
    };

    return (
        <div className="h-full w-full min-h-[300px] min-w-[480px] object-cover rounded-sm">
            {project_video && (
                <ReactPlayer
                    url={`https://www.youtube.com/watch?v=${"CQQc8QyIGl0"}`} // YouTube video URL passed dynamically
                    {...videoOptions}
                />
            )}
        </div>
    );
};

export default VideoPlayer;
