import { TbFile3D } from "react-icons/tb"; 
import { MdOpenInBrowser } from "react-icons/md"; 
import React, { useEffect } from 'react';
import DropboxChooser from 'react-dropbox-chooser';

const DropBoxUploadFileChooser = ({ btnText, files = [], setFiles, isMultiple, extensions  , callBackFunc}) => {
    const dropbox_app_key = import.meta.env.VITE_dropbox_app_key;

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
            callBackFunc(filesURL)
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
        success={onSuccess}
        cancel={() => console.log("close")}
        multiselect={isMultiple}
        extensions={extensions ?extensions:['.glb', '.obj']} >
        <div className="dropbox-button cursor-pointer ">{btnText === '3dModel' ? (files[0]?.name ? <span className="flex items-center"><TbFile3D  className="text-primary" size={24}/>  {files[0]?.name}</span> : <span className="flex gap-1"><MdOpenInBrowser className="text-primary" size={22}/>  Choose a 3D file ex: .gbl, .obj</span>) :
        btnText
        }</div>
    </DropboxChooser>
    );
};

export default DropBoxUploadFileChooser;
