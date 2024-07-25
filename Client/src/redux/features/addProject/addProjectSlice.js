import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    uniqueID: 1,
    thumbnail: null,
    thumbnailPrev: '',
    uploadedPVideo: null,
    projectVideoURL: '',
    isProjectVideo: true,
    isProjectVideo: true,
    isYtUploading: false,
    ytUploadedVideoId: '',
    imageFile: [],
    imagePreview: [],
    isDragging: false,
    shortDesLength: 180,
    isFeatured: true,
    is3dModel: true,
    p3dModel: '', // 3dModel File
    allStatus: ['publish', 'pending', 'private'],
    allProjectStatus: ['Completed', 'Under Construction', 'Upcoming Project'],
    ytVisibility: ['Public', 'Unlisted'],
    status: 'publish',
    projectStatus: 'Completed',
    contributors: [],
    serviceID: ""

};

const addProjectSlice = createSlice({
    name: 'addProjectSlice',
    initialState,
    reducers: {
        setUniqueID(state, action) {
            state.uniqueID = action.payload;
        },
        setThumbnail(state, action) {
            state.thumbnail = action.payload;
        },
        setThumbnailPrev(state, action) {
            state.thumbnailPrev = action.payload;
        },
        setUploadedPVideo(state, action) {
            state.uploadedPVideo = action.payload;
        },
        setProjectVideoURL(state, action) {
            state.projectVideoURL = action.payload;
        },
        setIsProjectVideo(state, action) {
            state.isProjectVideo = action.payload;
        },
        setIsYtUploading(state, { payload }) {
            state.isYtUploading = payload
        },
        setYtUploadedId(state, { payload }) {
            state.ytUploadedVideoId = payload
        },
        setImageFile(state, action) {
            state.imageFile = action.payload;
        },
        setImagePreview(state, action) {
            state.imagePreview = action.payload;
        },

        setIsDragging(state, action) {
            state.isDragging = action.payload;
        },
        setShortDesLength(state, action) {
            state.shortDesLength = action.payload;
        },
        setIsFeatured(state, action) {
            state.isFeatured = action.payload;
        },
        setIs3dModel(state, action) {
            state.is3dModel = action.payload;
        },
        setP3dModel(state, action) {
            state.p3dModel = action.payload;
        },
        setStatus(state, action) {
            state.status = action.payload;
        },
        setProjectStatus(state, action) {
            state.projectStatus = action.payload;
        },
        setContributors(state, { payload }) {
            const exist = state.contributors?.find(cont => cont?._id === payload?._id)
            if (!exist) {
                state.contributors = [...state.contributors, payload]
            }
        },
        setContributorsAll(state, { payload }) {
            state.contributors = payload
        },
        setServiceID(state, { payload }) {
            state.serviceID = payload
        }

    }
});

export const {
    setUniqueID,
    setThumbnail,
    setThumbnailPrev,
    setUploadedPVideo,
    setProjectVideoURL,
    setIsProjectVideo,
    setIsYtUploading,
    setYtUploadedId,
    setImageFile,
    setImagePreview,
    setIsDragging,
    setShortDesLength,
    setIsFeatured,
    setIs3dModel,
    setP3dModel,
    setStatus,
    setProjectStatus,
    setContributors,
    setContributorsAll,
    setServiceID
} = addProjectSlice.actions;

export default addProjectSlice.reducer;
