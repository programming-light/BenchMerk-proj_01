import React, { useState, useEffect } from 'react';

const SearchBar = ({ data, setData, placeholder, searchTypes = ['email'] }) => {
    const [originalData, setOriginalData] = useState(data);
    const [selectedSearchType, setSelectedSearchType] = useState(searchTypes[0]);
    const [searchValue, setSearchValue] = useState('');

    useEffect(() => {
        setOriginalData(data);
    }, [data]);

    const handleDataFilter = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchValue(value);

        if (value === "") {
            setData(originalData); // Reset to original data if the search input is empty
            return;
        }


        // Apply filtering based on selected search type
        const filteredData = originalData.filter(d => {
            const keys = selectedSearchType.split('?.');
            const fieldValue = keys.reduce((obj, key) => obj?.[key], d)
            return fieldValue?.toString().toLowerCase().includes(value);
        });

        setData(filteredData);
    };

    return (
        <div className='w-full text-center relative flex justify-center'>
            <div className='w-[300px] md:w-[500px] flex relative rounded-full shadow-md'>
                <input
                    value={searchValue}
                    onChange={handleDataFilter}
                    type="text"
                    title={`Just Type ${placeholder ? placeholder : ''}`}
                    className='py-2 px-4 border-2 rounded-full w-full shadow-md'
                    placeholder={`Search By ${placeholder ? placeholder : ''} ...`}
                />
                <select
                    value={selectedSearchType}
                    onChange={(e) => setSelectedSearchType(e.target.value)}
                    className="py-[7px] font-semibold capitalize px-2 w-[100px] lg:w-auto md:px-4 h-full border-2 bg-fourth rounded-full  absolute right-0"
                >
                    {searchTypes.map((type) => <option className='bg-white text-sm' key={type?.value || type} value={type?.value || type}>
                        {type?.label || type}
                    </option>
                    )}
                </select>
            </div>
        </div>
    );
};

export default SearchBar;
