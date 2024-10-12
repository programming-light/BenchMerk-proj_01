import React from 'react';

const ModalViewer = ({ showModal, setShowModal, fullScreenMobile, children }) => {
    React.useEffect(() => {
        // Disable scroll on body when modal is open
        if (showModal) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        // Cleanup the overflow property when the component unmounts
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [showModal]);

    return (
        <div className={`fixed inset-0 compScroll flex items-center justify-center bg-secondary/50 z-[9999] ${!showModal ? "hidden" : ""}`}>
            <div
                className={`relative compScroll bg-fourth set shadow-md rounded-md p-5 w-full ${fullScreenMobile ? 'h-full md:max-h-auto md:h-auto ' : 'h-auto max-h-[calc(100vh-3rem)] md:max-w-3xl md:max-h-90vh'} max-w-[900px] overflow-auto`}
            >
                <button
                    className='absolute right-3 top-3'
                    onClick={() => setShowModal(false)}
                >
                    <svg
                        aria-hidden="true"
                        className="w-10 h-10 p-2 rounded-full bg-thardary shadow-md text-fourth relative z-50"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        ></path>
                    </svg>
                </button>

                <div className='mt-5 compScroll '>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default ModalViewer;
