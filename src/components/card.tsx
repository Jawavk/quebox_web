// import { MapPin, Pencil, Trash2, Globe, Building2, Home } from "lucide-react";

// const Card = ({
//     data,
//     onEdit,
//     onDelete,
//     editIcon = <Pencil size={16} className="text-gray-600" />,
//     deleteIcon = <Trash2 size={16} className="text-color" />,
//     mapPinIcon = <MapPin className="text-orange-500 mr-2" size={24} />,
//     globeIcon = <Globe className="mr-2" size={16} />,
//     buildingIcon = <Building2 className="mr-2" size={16} />,
//     homeIcon = <Home className="mr-2" size={16} />,
// }) => {
//     return (
//         <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-200 border border-gray-100">
//             <div className="flex justify-between items-start mb-4">
//                 <div className="flex items-center">
//                     {mapPinIcon}
//                     <h3 className="font-semibold text-lg text-gray-800">{data.name}</h3>
//                 </div>
//                 <div className="flex gap-2">
//                     <button
//                         onClick={onEdit}
//                         className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
//                     >
//                         {editIcon}
//                     </button>
//                     <button
//                         onClick={onDelete}
//                         className="p-2 hover:bg-red-50 rounded-full transition-colors duration-200"
//                     >
//                         {deleteIcon}
//                     </button>
//                 </div>
//             </div>

//             <div className="space-y-3">
//                 <div className="flex items-center text-gray-600">
//                     {globeIcon}
//                     <span>{data.country1name}</span>
//                 </div>
//                 <div className="flex items-center text-gray-600">
//                     {buildingIcon}
//                     <span>{data.city1name}, {data.state1name}</span>
//                 </div>
//                 <div className="flex items-center text-gray-600">
//                     {homeIcon}
//                     <span>{data.pincode}</span>
//                 </div>
//             </div>

//             <div className="mt-4 pt-4 border-t border-gray-100">
//                 <div className="flex justify-between text-sm">
//                     <div className="text-green-600 font-medium">
//                         {data.activeRestaurants || 0} Active Restaurants
//                     </div>
//                     <div className="text-orange-500 font-medium">
//                         {data.deliveryTime || 'N/A'} mins delivery
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Card;



// import { Pencil, Trash2, MapPin, Home } from "lucide-react";

// // Define the type for the column structure
// type Column = {
//     key: string; // The key in the data object to display
//     icon?: JSX.Element; // Optional icon for the column
// };

// type CardProps = {
//     data: any;
//     columns: Column[];
//     headerName: String;
//     onEdit: () => void;
//     onDelete: () => void;
//     editIcon?: JSX.Element;
//     deleteIcon?: JSX.Element;
//     defaultIcon?: JSX.Element;
//     homeIcon?: JSX.Element;
// };

// const Card: React.FC<CardProps> = ({
//     data,
//     columns = [],
//     headerName,
//     onEdit,
//     onDelete,
//     editIcon = <Pencil size={16} className="text-gray-600" />,
//     deleteIcon = <Trash2 size={16} className="text-color" />,
//     defaultIcon = <MapPin size={16} className="text-gray-400" />,
//     homeIcon = <Home className="text-orange-500 mr-2" size={24} />,

// }) => {
//     return (
//         <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-200 border border-gray-100">
//             {/* Header Section */}
//             <div className="flex justify-between items-start mb-4">
//                 <div className="flex items-center">
//                     {homeIcon}
//                     {/* {columns.find(col => col.key === 'name')?.icon || defaultIcon} */}
//                     <h3 className="font-semibold text-lg text-gray-800">{headerName}</h3>
//                 </div>
//                 <div className="flex gap-2">
//                     <button
//                         onClick={onEdit}
//                         className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
//                     >
//                         {editIcon}
//                     </button>
//                     <button
//                         onClick={onDelete}
//                         className="p-2 hover:bg-red-50 rounded-full transition-colors duration-200"
//                     >
//                         {deleteIcon}
//                     </button>
//                 </div>
//             </div>

//             {/* Dynamic Columns Section */}
//             <div className="space-y-3">
//                 {columns.map(({ key, icon }) => (
//                     <div key={key} className="flex items-center text-gray-600">
//                         {icon || defaultIcon}
//                         <span>{data[key]}</span>
//                     </div>
//                 ))}
//             </div>

//             {/* Footer Section */}
//             {/* <div className="mt-4 pt-4 border-t border-gray-100">
//                 <div className="flex justify-between text-sm">
//                     <div className="text-green-600 font-medium">
//                         {data.activeRestaurants || 0} Active Restaurants
//                     </div>
//                     <div className="text-orange-500 font-medium">
//                         {data.deliveryTime || 'N/A'} mins delivery
//                     </div>
//                 </div>
//             </div> */}
//         </div>
//     );
// };

// export default Card;


// import { Pencil, Trash2, MapPin, Home } from "lucide-react";

// type Column = {
//     key: string; // The key in the data object to display
//     icon?: JSX.Element; // Optional icon for the column
//     label?: string;
// };

// type CardProps = {
//     data: any;
//     columns: Column[];
//     headerName: string;
//     onEdit?: () => void;
//     onDelete?: () => void;
//     editIcon?: JSX.Element;
//     deleteIcon?: JSX.Element;
//     defaultIcon?: JSX.Element;
//     homeIcon?: JSX.Element;

// };

// const Card: React.FC<CardProps> = ({
//     data,
//     columns = [],
//     headerName,
//     onEdit,
//     onDelete,
//     editIcon = <Pencil size={16} className="text-gray-600" />,
//     deleteIcon = <Trash2 size={16} className="text-color" />,
//     defaultIcon = <MapPin size={16} className="text-gray-400" />,
//     homeIcon = <Home className="text-orange-500 mr-2" size={24} />,
// }) => {
//     return (
//         <div className="bg-white rounded-lg shadow-md p-5 border border-gray-200">
//             {/* Header */}
//             <div className="flex justify-between items-center mb-4">
//                 <div className="flex items-center">
//                     {homeIcon}
//                     <h3 className="font-semibold text-xl text-gray-800 ml-2">
//                         {headerName}
//                     </h3>
//                 </div>
//                 <div className="flex gap-2">
//                     <button
//                         onClick={onEdit}
//                         className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
//                         aria-label="Edit"
//                     >
//                         {editIcon}
//                     </button>
//                     <button
//                         onClick={onDelete}
//                         className="p-2 hover:bg-red-50 rounded-full transition-colors duration-200"
//                         aria-label="Delete"
//                     >
//                         {deleteIcon}
//                     </button>
//                 </div>
//             </div>

//             {/* Dynamic Content */}
//             <div className="space-y-2">
//                 {columns.map(({ key, icon, label }) => (
//                     <div key={key} className="flex items-center text-gray-700">
//                         {icon || defaultIcon}
//                         <span className="ml-2">
//                             {label && <span className="font-medium">{label}:</span>} {data[key]}
//                         </span>
//                     </div>
//                 ))}

//                 {/* Footer */}
//                 <hr className="mt-4"></hr>
//                 <div className="mt-4">
//                     {data.activeFlag ? (
//                         <span className="inline-block bg-green-100 text-green-600 text-sm font-medium px-3 py-1 rounded-full">
//                             Active
//                         </span>
//                     ) : (
//                         <span className="inline-block low-bg-color text-color text-sm font-medium px-3 py-1 rounded-full">
//                             InActive
//                         </span>
//                     )}
//                 </div>
//             </div>

//         </div>
//     );
// };

// export default Card;


// Card with Top line

// import { Pencil, Trash2, MapPin, Home } from "lucide-react";

// type Column = {
//     key: string;
//     icon?: JSX.Element;
//     label?: string;
// };

// type CardProps = {
//     data: any;
//     columns: Column[];
//     headerName: string;
//     onEdit?: () => void;
//     onDelete?: () => void;
//     editIcon?: JSX.Element;
//     deleteIcon?: JSX.Element;
//     defaultIcon?: JSX.Element;
//     homeIcon?: JSX.Element;
// };

// const Card: React.FC<CardProps> = ({
//     data,
//     columns = [],
//     headerName,
//     onEdit,
//     onDelete,
//     editIcon = <Pencil size={16} className="text-gray-600" />,
//     deleteIcon = <Trash2 size={16} className="text-color" />,
//     defaultIcon = <MapPin size={16} className="text-gray-400" />,
//     homeIcon = <Home className="text-orange-500 mr-2" size={24} />,
// }) => {
//     return (
//         <div className="bg-white rounded-lg shadow-md overflow-hidden">
//             {/* Red top border */}
//             <div className="h-1 bg-color"></div>

//             <div className="p-5">
//                 {/* Header with red text */}
//                 <div className="flex justify-between items-center mb-4">
//                     <div className="flex items-center">
//                         {homeIcon}
//                         <h3 className="font-semibold text-xl ml-2">
//                             {headerName}
//                         </h3>
//                     </div>
//                     <div className="flex gap-2">
//                         {onEdit && (
//                             <button
//                                 onClick={onEdit}
//                                 className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
//                                 aria-label="Edit"
//                             >
//                                 {editIcon}
//                             </button>
//                         )}
//                         {onDelete && (
//                             <button
//                                 onClick={onDelete}
//                                 className="p-2 hover:bg-red-50 rounded-full transition-colors duration-200"
//                                 aria-label="Delete"
//                             >
//                                 {deleteIcon}
//                             </button>
//                         )}
//                     </div>
//                 </div>

//                 {/* Dynamic Content */}
//                 <div className="space-y-2">
//                     {columns.map(({ key, icon, label }) => (
//                         <div key={key} className="flex items-center text-gray-700">
//                             {icon || defaultIcon}
//                             <span className="ml-2">
//                                 {label && <span className="font-medium">{label}:</span>} {data[key]}
//                             </span>
//                         </div>
//                     ))}

//                     {/* Footer - Only show if activeFlag is defined */}
//                     {typeof data.activeFlag !== 'undefined' && (
//                         <>
//                             <hr className="mt-4" />
//                             <div className="mt-4">
//                                 {data.activeFlag ? (
//                                     <span className="inline-block bg-green-100 text-green-600 text-sm font-medium px-3 py-1 rounded-full">
//                                         Active
//                                     </span>
//                                 ) : (
//                                     <span className="inline-block low-bg-color text-color text-sm font-medium px-3 py-1 rounded-full">
//                                         InActive
//                                     </span>
//                                 )}
//                             </div>
//                         </>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Card;


// Card with left side line

// import { Pencil, Trash2, MapPin, Home } from "lucide-react";

// type Column = {
//     key: string;
//     icon?: JSX.Element;
//     label?: string;
// };

// type CardProps = {
//     data: any;
//     columns: Column[];
//     headerName: string;
//     onEdit?: () => void;
//     onDelete?: () => void;
//     editIcon?: JSX.Element;
//     deleteIcon?: JSX.Element;
//     defaultIcon?: JSX.Element;
//     homeIcon?: JSX.Element;
// };

// const Card: React.FC<CardProps> = ({
//     data,
//     columns = [],
//     headerName,
//     onEdit,
//     onDelete,
//     editIcon = <Pencil size={16} className="text-gray-600" />,
//     deleteIcon = <Trash2 size={16} className="text-color" />,
//     defaultIcon = <MapPin size={16} className="text-gray-400" />,
//     homeIcon = <Home className="text-orange-500 mr-2" size={24} />,
// }) => {
//     return (
//         <div className="bg-white rounded-lg shadow-md overflow-hidden flex">
//             {/* Thick red left border */}
//             <div className="w-2 bg-color"></div>

//             <div className="flex-1 p-5">
//                 {/* Header with red text */}
//                 <div className="flex justify-between items-center mb-4">
//                     <div className="flex items-center">
//                         {homeIcon}
//                         <h3 className="font-semibold text-xl text-color ml-2">
//                             {headerName}
//                         </h3>
//                     </div>
//                     <div className="flex gap-2">
//                         {onEdit && (
//                             <button
//                                 onClick={onEdit}
//                                 className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
//                                 aria-label="Edit"
//                             >
//                                 {editIcon}
//                             </button>
//                         )}
//                         {onDelete && (
//                             <button
//                                 onClick={onDelete}
//                                 className="p-2 hover:bg-red-50 rounded-full transition-colors duration-200"
//                                 aria-label="Delete"
//                             >
//                                 {deleteIcon}
//                             </button>
//                         )}
//                     </div>
//                 </div>

//                 {/* Dynamic Content */}
//                 <div className="space-y-2">
//                     {columns.map(({ key, icon, label }) => (
//                         <div key={key} className="flex items-center text-gray-700">
//                             {icon || defaultIcon}
//                             <span className="ml-2">
//                                 {label && <span className="font-medium">{label}:</span>} {data[key]}
//                             </span>
//                         </div>
//                     ))}

//                     {/* Footer - Only show if activeFlag is defined */}
//                     {typeof data.activeFlag !== 'undefined' && (
//                         <>
//                             <hr className="mt-4" />
//                             <div className="mt-4">
//                                 {data.activeFlag ? (
//                                     <span className="inline-block bg-green-100 text-green-600 text-sm font-medium px-3 py-1 rounded-full">
//                                         Active
//                                     </span>
//                                 ) : (
//                                     <span className="inline-block low-bg-color text-color text-sm font-medium px-3 py-1 rounded-full">
//                                         InActive
//                                     </span>
//                                 )}
//                             </div>
//                         </>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Card;


// Card with background heading

// import { Pencil, Trash2, MapPin, Home } from "lucide-react";

// type Column = {
//     key: string;
//     icon?: JSX.Element;
//     label?: string;
// };

// type CardProps = {
//     data: any;
//     columns: Column[];
//     headerName: string;
//     onEdit?: () => void;
//     onDelete?: () => void;
//     editIcon?: JSX.Element;
//     deleteIcon?: JSX.Element;
//     defaultIcon?: JSX.Element;
//     homeIcon?: JSX.Element;
// };

// const Card: React.FC<CardProps> = ({
//     data,
//     columns = [],
//     headerName,
//     onEdit,
//     onDelete,
//     editIcon = <Pencil size={16} className="text-gray-600" />,
//     deleteIcon = <Trash2 size={16} className="text-color" />,
//     defaultIcon = <MapPin size={16} className="text-gray-400" />,
//     homeIcon = <Home className="text-orange-500 mr-2" size={24} />,
// }) => {
//     return (
//         <div className="bg-white rounded-lg shadow-md overflow-hidden flex">
//             {/* Thick red left border */}
//             {/* <div className="w-10 bg-color"></div> */}

//             <div className="flex-1">
//                 {/* Header with background */}
//                 <div className="low-bg-color p-2">
//                     <div className="flex justify-between items-center">
//                         <div className="flex items-center">
//                             {homeIcon}
//                             <h3 className="text-xl ml-2">
//                                 {headerName}
//                             </h3>
//                         </div>
//                         <div className="flex gap-2">
//                             {onEdit && (
//                                 <button
//                                     onClick={onEdit}
//                                     className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
//                                     aria-label="Edit"
//                                 >
//                                     {editIcon}
//                                 </button>
//                             )}
//                             {onDelete && (
//                                 <button
//                                     onClick={onDelete}
//                                     className="p-2 hover:bg-red-50 rounded-full transition-colors duration-200"
//                                     aria-label="Delete"
//                                 >
//                                     {deleteIcon}
//                                 </button>
//                             )}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Dynamic Content */}
//                 <div className="p-5 space-y-2">
//                     {columns.map(({ key, icon, label }) => (
//                         <div key={key} className="flex items-center text-gray-700">
//                             {icon || defaultIcon}
//                             <span className="ml-2">
//                                 {label && <span className="font-medium">{label}:</span>} {data[key]}
//                             </span>
//                         </div>
//                     ))}

//                     {/* Footer - Only show if activeFlag is defined */}
//                     {typeof data.activeFlag !== 'undefined' && (
//                         <>
//                             <hr className="mt-4" />
//                             <div className="mt-4">
//                                 {data.activeFlag ? (
//                                     <span className="inline-block bg-green-100 text-green-600 text-sm font-medium px-3 py-1 rounded-full">
//                                         Active
//                                     </span>
//                                 ) : (
//                                     <span className="inline-block low-bg-color text-color text-sm font-medium px-3 py-1 rounded-full">
//                                         InActive
//                                     </span>
//                                 )}
//                             </div>
//                         </>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Card;



import { Pencil, Trash2, MapPin, Home } from "lucide-react";
import { useState } from "react";

type Column = {
    key: string;
    icon?: JSX.Element;
    label?: string;
};

type CardProps = {
    data: any;
    columns: Column[];
    headerName: string | undefined;
    onEdit?: () => void;
    onDelete?: () => void;
    editIcon?: JSX.Element;
    deleteIcon?: JSX.Element;
    defaultIcon?: JSX.Element;
    homeIcon?: JSX.Element;
};

const Card: React.FC<CardProps> = ({
    data,
    columns = [],
    headerName,
    onEdit,
    onDelete,
    editIcon = <Pencil size={16} className="text-gray-600" />,
    deleteIcon = <Trash2 size={16} className="text-color" />,
    defaultIcon = <MapPin size={16} className="text-gray-400" />,
    homeIcon = <Home className="text-orange-500 mr-2" size={24} />,
}) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 ${isHovered ? 'shadow-lg transform -translate-y-1' : ''
                }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="border-l-4 border-color">
                {/* Header with background */}
                <div className={`bg-gradient-to-r from-red-100 to-white p-2 transition-colors duration-300 ${isHovered ? 'from-red-300' : 'from-red-100'
                    }`}>
                    <div className="flex justify-between items-center gap-4">
                        <div className="flex items-center min-w-0">
                            <div className={`transition-transform duration-300 flex-shrink-0 ${isHovered ? 'scale-110' : ''
                                }`}>
                                {homeIcon}
                            </div>
                            <h3 className="text-xl text-gray-800 truncate">
                                {headerName}
                            </h3>
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                            {onEdit && (
                                <button
                                    onClick={onEdit}
                                    className="p-1.5 hover:bg-white/80 rounded-full transition-all duration-200 hover:shadow-sm"
                                    aria-label="Edit"
                                >
                                    {editIcon}
                                </button>
                            )}
                            {onDelete && (
                                <button
                                    onClick={onDelete}
                                    className="p-1.5 hover:bg-red-50 rounded-full transition-all duration-200 hover:shadow-sm"
                                    aria-label="Delete"
                                >
                                    {deleteIcon}
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Dynamic Content */}
                <div className="p-2 space-y-2">
                    {columns.map(({ key, icon, label }) => (
                        <div key={key}
                            className="flex items-center text-gray-700 hover:bg-gray-50 rounded-md transition-colors duration-200">
                            <div className="text-gray-500 flex-shrink-0">
                                {icon || defaultIcon}
                            </div>
                            <span className="ml-2 min-w-0">
                                {label && (
                                    <span className="font-medium text-gray-900">{label}: </span>
                                )}
                                <span className="text-gray-600">{data[key]}</span>
                            </span>
                        </div>
                    ))}

                    {/* Footer - Only show if activeFlag is defined */}
                    {typeof data.activeFlag !== 'undefined' && (
                        <div className="pt-2 mt-2 border-t border-gray-100">
                            {data.activeFlag ? (
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                                    <span className="w-2 h-2 rounded-full bg-green-500 mr-1"></span>
                                    Active
                                </span>
                            ) : (
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-sm font-medium low-bg-color text-red-700">
                                    <span className="w-2 h-2 rounded-full bg-color mr-1"></span>
                                    InActive
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Card;