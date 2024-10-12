export const filterData = (data, query, searchType) => {
    if (!query) return data; // If no query, return original data
    const lowercasedQuery = query.toLowerCase();
    return data.filter((item) => {
        const value = item?.[searchType] ?? ''; // Default to an empty string if undefined
        return value.toLowerCase().includes(lowercasedQuery);
    });
};
