import React from 'react';

const getPages = (current, total) => {
    const pages = [];
    if (total <= 5) {
        for (let i = 1; i <= total; i++) {
            pages.push(i);
        }
    } else {
        if (current <= 3) {
            pages.push(1, 2, 3, '...', total);
        } else if (current >= total - 2) {
            pages.push(1, '...', total - 2, total - 1, total);
        } else {
            pages.push(1, '...', current - 1, current, current + 1, '...', total);
        }
    }
    return pages;
};

const Pagination = ({ page, pageHandler, dynamicPageCount }) => {
    const pages = getPages(page, dynamicPageCount);

    return (
        <div className='mt-10 space-x-4 flex justify-center'>
            <button
                onClick={() => pageHandler(page - 1)}
                disabled={page === 1}
                className={`${page === 1 ? "bg-red-400" : "bg-red-500"} text-white px-3 py-1 rounded-md cursor-pointer`}
            >
                Prev
            </button>
            {/* Dynamic Page Numbers */}
            {pages.map((p, index) => (
                <button
                    key={index}
                    onClick={() => {
                        if (p !== '...') {
                            pageHandler(p);
                        }
                    }}
                    className={`px-3 py-1 rounded-md cursor-pointer ${page === p ? 'border-b-2 border-red-500' : 'bg-red-500 text-white'}`}
                    disabled={p === '...'} // Disable clicking on '...'
                >
                    {p}
                </button>
            ))}
            <button
                onClick={() => pageHandler(page + 1)}
                disabled={page === dynamicPageCount}
                className={`${page === dynamicPageCount ? "bg-red-400" : "bg-red-500"} text-white px-3 py-1 rounded-md cursor-pointer`}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;