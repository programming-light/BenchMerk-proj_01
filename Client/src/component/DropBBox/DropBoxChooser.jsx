import { TbFile3D } from "react-icons/tb";
import { MdOpenInBrowser } from "react-icons/md";
import React, { useEffect } from 'react';
import DropBoxChooser from 'react-dropbox-chooser';

const DropBoxUploadFileChooser = ({ btnText, files = [], setFiles, isMultiple, extensions, callBackFunc }) => {
    const dropbox_app_key = import.meta.env.VITE_dropbox_app_key;

    const onSuccess = (files) => {
        console.log("object")

        if (files && files.length > 0) {
            const filesURL = files.map(file => {
                // Convert the file link
                const fileLink = file.link.replace('www.dropbox.com', 'dl.dropboxusercontent.com');
                return { url: fileLink, name: file.name };
            });
            setFiles(filesURL);
            callBackFunc(filesURL)
        } else {
            console.log('No files selected.');
        }
    };

    const onCancel = () => {
        console.log('Dropbox Cancel Callback triggered');
    };

    return (
        <DropBoxChooser
            appKey={dropbox_app_key}
            success={onSuccess}
            cancel={() => console.log("close")}
            multiselect={isMultiple}
            extensions={extensions ? extensions : ['.glb', '.obj']} >
            <div className="dropbox-button cursor-pointer ">{btnText === '3dModel' ? (files?.name ? <span className="flex items-center" title={files?.name}><TbFile3D className="text-primary" size={24} />  {files?.name?.length > 25 ? files?.name?.slice(0, 25) + '...' : files?.name}</span> : <span className="flex gap-1"><MdOpenInBrowser className="text-primary" size={22} />  Choose a 3D file ex: .gbl, .obj</span>) :
                btnText
            }</div>
        </DropBoxChooser>
    );
};

export default DropBoxUploadFileChooser;
