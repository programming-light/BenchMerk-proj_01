export const ConvertToImgLink = (string) => {
    if (!string) return;

    const hasHttp = string.startsWith('https://') || string.startsWith('http://');
    const isDropboxLink = string.startsWith('https://dl.dropboxusercontent.com/');
    const local = string.startsWith('/src')
    if (!hasHttp && !isDropboxLink && !local) {
        const result = 'https://dl.dropboxusercontent.com/scl/fi/' + string;
        return result;
    } else return string;
};
