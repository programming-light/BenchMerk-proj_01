const key = import.meta.env.VITE_IMGBB_API_KEY
export const uploadImages = async (files, imageUrls = [], dispatch, setImageUrls) => {
  const urls = [];

  for (const file of files) {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`/api/imgbb?key=${key}`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
console.log("success:",data.data)
    if (data.success) {
      urls.push({ url: data.data?.url, deleteUrl: data.data?.delete_url });
    }

  }

  if (dispatch && setImageUrls) {
    const prevUrls = [...imageUrls]
    const allUrls = [...prevUrls, ...urls]
    dispatch(setImageUrls(allUrls));
  }
  if (urls?.length > 0) return urls
};


export const deleteImgBBImage = async (deleteUrl, imageUrls = [], dispatch, setImageUrls) => {
  const copyImageUrls= [...imageUrls]


  const response = await fetch(deleteUrl, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${key}`, // Replace with your ImgBB API key if required
    },
  });

  if (response.ok) {
    console.log('Image deleted successfully');
   
    const filterResult = copyImageUrls.filter(image => image.deleteUrl !== deleteUrl)
    console.log("🚀 ~ deleteImgBBImage ~ filterResult:", filterResult)
  
    if (dispatch) {
      dispatch(setImageUrls(filterResult))
    }
    return filterResult

  } else {
    console.error('Failed to delete image');
    // Handle error scenarios
  }
 
};