import cryptoJs from "crypto-js";

const cryptoJs_SP = import.meta.env.VITE_cryptoJs_SP

export const encryptData = (data) => {
    return cryptoJs.AES.encrypt(data, cryptoJs_SP);
}

export const decryptData = (encryptedData) => {
    const decrypted = cryptoJs.AES.decrypt(encryptedData, cryptoJs_SP).toString(cryptoJs.enc.Utf8)
    return decrypted;
}

export const encryptDataAndStore = (storName, recevedData) => {
    const data = JSON.stringify(recevedData)
    const encrypted = cryptoJs.AES.encrypt(data, cryptoJs_SP).toString();
    localStorage.setItem(storName, encrypted)
}


export const decryptDataFromStore = (storName) => {
    const encryptedData = localStorage.getItem(storName)

    if (encryptedData) {
        const decryptData = cryptoJs.AES.decrypt(encryptedData, cryptoJs_SP).toString(cryptoJs.enc.Utf8)
        console.log("🚀 ~ decryptDataFromStore ~ encryptedData:", JSON.parse(decryptData))
        return JSON.parse(decryptData)
    }
}


export const removeFromStore = (storName) => {
    localStorage.removeItem(storName)
}

