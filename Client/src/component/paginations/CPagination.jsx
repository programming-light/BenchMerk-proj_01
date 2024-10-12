import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import React from 'react';

const CPagination = ({ dataLength, selectedPage, setSelectedPage, itemsPerPage, setItemsPerPage, pages, setPages }) => {

    const getPagesToShow = () => {
        const pagesToShow = [];
        const startPage = Math.floor((selectedPage - 1) / 10) * 10 + 1;
        const endPage = Math.min(startPage + 9, pages?.length);

        for (let i = startPage; i <= endPage; i++) {
            if (i <= pages?.length) {
                pagesToShow.push(i);
            }
        }

        return pagesToShow;
    };

    const pagesToShow = getPagesToShow();


    React.useEffect(() => {
        const page = [...Array(Math.ceil(dataLength / itemsPerPage)).keys()]?.map(i => i + 1)
        setSelectedPage(1)
        setPages(page)
    }, [itemsPerPage]);

    return (<div className='w-full mt-auto flex justify-center'>
        <Pagination>

            <PaginationContent>
                <PaginationItem onClick={() => selectedPage !== 1 && setSelectedPage(prev => prev - 1)}>
                    <PaginationPrevious href="./" />
                </PaginationItem>
                {pagesToShow?.map(i => <PaginationItem key={i}>
                    <PaginationLink to="./" onClick={() => setSelectedPage(i)} isActive={i === selectedPage}>{i}</PaginationLink>
                </PaginationItem>)}

                {/* <PaginationItem>
                    <PaginationLink to="./" isActive>
                        2
                    </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                    <PaginationLink to="/" isActive>3</PaginationLink>
                </PaginationItem> */}

                {(pagesToShow?.length > 9 && pagesToShow[9] !== pages[pages?.length - 1]) && <PaginationItem className="cursor-pointer">
                    <PaginationEllipsis onClick={() => setSelectedPage(prev => prev + 9)} />
                </PaginationItem>}
                <PaginationItem onClick={() => pages?.length !== selectedPage && setSelectedPage(prev => prev + 1)}>
                    <PaginationNext href="./" />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
        <select value={itemsPerPage} onChange={(e) => setItemsPerPage(parseInt(e.target.value))} className="text-xs iconButton text-primary p-3 rounded-md bg-muted capitalize shadow-md">
            <option>05</option>
            <option>10</option>
            <option>20</option>
            <option>50</option>
            <option>100</option>
        </select>
    </div >
    );
};

export default CPagination;