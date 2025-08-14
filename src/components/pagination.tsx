// import React, { useState, useMemo, useCallback } from 'react';

// interface PaginationProps {
//     totalItems: number;
//     itemsPerPage: number;
//     currentPage: number;
//     onPageChange: (page: number) => void;
// }

// export const Pagination: React.FC<PaginationProps> = ({
//     totalItems,
//     itemsPerPage,
//     currentPage,
//     onPageChange
// }) => {
//     const totalPages = Math.ceil(totalItems / itemsPerPage);

//     const handlePageChange = useCallback((page: number) => {
//         onPageChange(page);
//     }, [onPageChange]);

//     return (
//         <div className="flex justify-end items-center mt-4">
//             <div className="flex items-center space-x-2">
//                 <button
//                     onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
//                     disabled={currentPage === 1}
//                     className="px-4 py-1 bg-color text-white rounded disabled:opacity-50"
//                 >
//                     Previous
//                 </button>
//                 <span className="text-sm text-gray-600">
//                     Page {currentPage} of {totalPages}
//                 </span>
//                 <button
//                     onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
//                     disabled={currentPage === totalPages}
//                     className="px-4 py-1 bg-color text-white rounded disabled:opacity-50"
//                 >
//                     Next
//                 </button>
//             </div>
//         </div>
//     );
// };





import React, { useState, useMemo, useCallback } from 'react';

interface PaginationProps {
    totalItems: number;
    itemsPerPage: number;
    currentPage: number;
    onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
    totalItems,
    itemsPerPage,
    currentPage,
    onPageChange
}) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const handlePageChange = useCallback((page: number) => {
        onPageChange(page);
    }, [onPageChange]);

    return (
        <div className="pagination-container">
            <div className="flex justify-end items-center fixed bottom-6 left-0 right-16 py-2 z-10">
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-1 bg-color text-white rounded disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <span className="text-sm text-gray-600">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-1 bg-color text-white rounded disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
        // <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 sm:px-6">
        //     <div className="flex items-center">
        //         <span className="text-sm text-gray-700">
        //             Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} entries
        //         </span>
        //     </div>
        //     <div className="flex gap-2">
        //         <button
        //             onClick={() => onPageChange(currentPage - 1)}
        //             disabled={currentPage === 1}
        //             className={`px-3 py-1 rounded ${currentPage === 1 ? 'bg-gray-100 text-gray-400' : 'bg-white text-gray-700 hover:bg-gray-50 border'}`}
        //         >
        //             Previous
        //         </button>
        //         <button
        //             onClick={() => onPageChange(currentPage + 1)}
        //             disabled={currentPage === totalPages}
        //             className={`px-3 py-1 rounded ${currentPage === totalPages ? 'bg-gray-100 text-gray-400' : 'bg-white text-gray-700 hover:bg-gray-50 border'}`}
        //         >
        //             Next
        //         </button>
        //     </div>
        // </div>
    );
};