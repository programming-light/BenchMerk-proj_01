import React, { Children } from 'react';

const ModalViewer = ({showModal,setShowModal, children}) => {
  
    return (
        <div className={`fixed flex items-center justify-center bg-secondary/50  z-[9999] inset-0 h-full w-full ${!showModal ? "hidden" : "scroll-my-3.5"}`}>
            
            <div className='md:min-w-96 md:min-h-52 min-h-full min-w-full bg-fourth shadow-md relative p-5 rounded-md'>
<button className='absolute right-3 top-3' onClick={()=>setShowModal(false)}><svg aria-hidden="true" className="w-10 h-10 relative z-50 p-2 rounded-full bg-thardary  shadow-md text-fourth " fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
</button>

<div className='mt-5 overflow-x-hidden overflow-y-scroll  md:overflow-hidden max-w-[900px]'>
    {children}
</div>
            </div>
        </div>
    );
};

export default ModalViewer;