
const parseObjectStringValueToInt = (data) => {
    let newData = []
    for (const key in data) {
        const value = parseInt(data[key]);
        let field = key
        newData.push({ field, value })
    }
    return newData
}


parseObjectStringValueToInt({ _id: '1', title: "1" })


module.exports = parseObjectStringValueToInt