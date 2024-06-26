import React, { useEffect } from 'react';
import DropboxChooser from 'react-dropbox-chooser';

const DropBoxUploadFileChooser = ({ btnText, files = [], setFiles, isMultiple }) => {
    const dropbox_app_key = import.meta.env.VITE_dropbox_app_key;

    useEffect(() => {
        console.log("Dropbox app key:", dropbox_app_key);
    }, [dropbox_app_key]);

    const onSuccess = (files) => {
        console.log("Dropbox Success Callback triggered with files:", files);
        if (files && files.length > 0) {
            const filesURL = files.map(file => {
                console.log("File received:", file);
                // Convert the file link
                const fileLink = file.link.replace('www.dropbox.com', 'dl.dropboxusercontent.com');
                return { url: fileLink, name: file.name };
            });
            setFiles(filesURL);
            console.log("Files URL after processing:", filesURL);
        } else {
            console.log('No files selected.');
        }
    };

    const onCancel = () => {
        console.log('Dropbox Cancel Callback triggered');
    };

    return (
        <DropboxChooser
            appKey={dropbox_app_key}
            success={files => this.onSuccess(files)}
            cancel={() => this.onCancel()}
            multiselect={isMultiple}
            extensions={['.glb', '.obj']}
        >
            <button className="btn-secondary dropbox-button">{btnText}</button>
        </DropboxChooser>
    );
};

export default DropBoxUploadFileChooser;
