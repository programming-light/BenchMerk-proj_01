import React, { useState } from 'react';
import DropboxChooser from 'react-dropbox-chooser'

const DropBoxUploadFileChooser = () => {
const [files, setFiles] = useState([])
    const onSuccess = (files) => {

        const filesURL = files.map(file => {
            console.log("🚀 ~ filesURL ~ file:", file)
            // converting the file link from
            // https://www.dropbox.com/scl/fi/qvxti3jm0sxs7zue27bbn/avocado.glb?rlkey=isxdr0hsclmzdahyxp29cmdsy&dl=0   
            // to 'www.dropbox.com', 'dl.dropboxusercontent.com'
            const fileLink = file.link.replace('www.dropbox.com', 'dl.dropboxusercontent.com')
            return {url: fileLink, name:file.name}
        })
        setFiles(filesURL)
        console.log("🚀 ~ filesURL ~ filesURL:", filesURL)
    }
    const onCancel = () => {
        console.log('closed')
    }


    return (
       <> <DropboxChooser
       appKey={'l08ecx3avfenzno'}
       success={onSuccess}
       cancel={onCancel}
       multiselect={true}
       extensions={['.glb', '.obj',]} >
       <button className="btn-secondary dropbox-button">Click me!</button>
   </DropboxChooser>
   
   
   <div className='mt-10 rounded p-3 space-y-2'>
{files.map(file=> <a className='mb-2 block text-xl' target='_blank' href={file.url} >{file?.name}</a>)}
   </div>
   </>
    );
};

export default DropBoxUploadFileChooser;