const apiKey = import.meta.env.VITE_IMGBB_API_KEY; // Replace with your ImgBB API key
export const uploadImagesToImgBB = async (files) => {
    const imageUrls = [];

    for (const file of files) {
        const formData = new FormData();
        formData.append('image', file);

        try {
            const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            console.log("🚀 ~ uploadImagesToImgBB ~ data:", data);

            if (data.success) {
                console.log('Upload successful:', data.data.url);
                imageUrls.push({ url: data.data.url, delete: data.data.delete_url });
            } else {
                console.error('Upload failed:', data);
            }
        } catch (error) {
            console.error('Error uploading image:', error);
        }
    }

    return imageUrls; // Return array of URLs for all uploaded images
};
