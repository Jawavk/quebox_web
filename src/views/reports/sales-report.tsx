// import { useState, useEffect } from 'react';
// import DatePicker from '@components/DatePicker';
// import { ChartNoAxesColumnIncreasing, FileText, Search } from 'lucide-react';
// import { getAllQboxEntities } from '@state/qboxEntitySlice';
// import { AppDispatch, RootState } from '@state/store';
// import { useDispatch } from 'react-redux';
// import { useSelector } from 'react-redux';
// import { getAllRestaurant } from '@state/restaurantSlice';
// import { getAllDeliiveryPartner, getPurchaseOrderStatus } from '@state/deliveryPartnerSlice';
// import { toast } from 'react-toastify';
// import Select from '@components/Select';
// import ReportCard from '@components/purchase-report-card';
// import { getSalesReport } from '@state/reportSlice';
// import SalesReportCard from '@components/sales-report-card';
// import { EmptyState } from '@view/Loader/Common widgets/empty_state';

// interface QBoxLocation {
//     qboxEntitySno: number;
//     qboxEntityName: string;
//     entityCode: string;
// }

// interface FilterState {
//     aggregator: any;
//     location: any;
//     restaurant: any;
//     date: string;
//     status: any;
// }

// interface OrderData {
//     total_cost: number;
//     food_sku_code: string;
//     food_sku_name: string;
//     purchase_date: string;
//     restaurant_id: number;
//     qbox_entity_id: number;
//     delivery_partner_id: number;
//     latest_workflow_stage: number;
//     total_ordered_quantity: number;
//     total_accepted_quantity: number;
//     latest_workflow_stage_description: string;
//     restaurant_name: string;
//     delivery_partner_name: string;
// }

// interface SalesReportProps {
//     isHovered: any;
// }

// const SalesReport: React.FC<SalesReportProps> = ({ isHovered }) => {

//     const [locations, setLocations] = useState<QBoxLocation[]>([]);
//     const dispatch = useDispatch<AppDispatch>();
//     const { qboxEntityList, qboxEntitySno } = useSelector(
//         (state: RootState) => state.qboxEntity
//     );
//     const { restaurantList, partnerOrderDashboardDetails } = useSelector(
//         (state: RootState) => state.restaurant
//     );
//     const { deliveryPartnerList, purchaseOrderStatusList } = useSelector(
//         (state: RootState) => state.deliveryPartners
//     );
//     const { salesReportList } = useSelector(
//         (state: RootState) => state.reportSlice
//     );

//     console.log(salesReportList)

//     const [filters, setFilters] = useState<FilterState>({
//         aggregator: null,
//         location: null,
//         restaurant: null,
//         // date: new Date().toISOString().split('T')[0],
//         date: '',
//         status: null
//     });
//     const [isLoading, setIsLoading] = useState(false);

//     useEffect(() => {
//         fetchLocations();
//         dispatch(getSalesReport({}))
//     }, []);

//     useEffect(() => {
//         if (deliveryPartnerList.length > 0 && qboxEntityList.length > 0 &&
//             restaurantList.length > 0 && purchaseOrderStatusList.length > 0) {
//             setFilters((prev: any) => ({
//                 ...prev,
//                 aggregator: null,
//                 location: null,
//                 restaurant: null,
//                 status: null,
//                 date: new Date().toISOString().split('T')[0]
//             }));
//             handleSearch();
//         }
//     }, [deliveryPartnerList, qboxEntityList, restaurantList, purchaseOrderStatusList]);

//     const fetchLocations = async () => {
//         try {
//             dispatch(getAllQboxEntities(qboxEntitySno != '0' ? { qboxEntitySno: qboxEntitySno } : {}));
//             dispatch(getAllRestaurant({}));
//             dispatch(getAllDeliiveryPartner({}));
//         } catch (error) {
//             console.error('Error fetching locations:', error);
//         }
//     };

//     const handleSearch = async () => {
//         setIsLoading(true);

//         // Helper function to convert single values to arrays
//         const convertToArray = (value) => {
//             return value && value !== 'All Aggregators' && value !== 'All Locations' && value !== 'All Restaurants'
//                 ? [parseInt(value)]
//                 : null;
//         };

//         try {
//             const queryParams = {
//                 delivery_partner_ids: convertToArray(filters.aggregator),
//                 qbox_entity_ids: convertToArray(filters.location),
//                 restaurant_ids: convertToArray(filters.restaurant),
//                 order_date: filters.date ? filters.date : null  // Make sure date is in YYYY-MM-DD format

//             };

//             // For debugging
//             console.log('Query params:', JSON.stringify(queryParams));

//             await dispatch(getSalesReport(queryParams));
//         } catch (error) {
//             toast.error('Failed to fetch orders');
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     // const handleSearch = async () => {
//     //     setIsLoading(true);
//     //     console.log(filters.aggregator)
//     //     try {
//     //         await dispatch(getSalesReport({
//     //             delivery_partner_ids: filters.aggregator == 'All Aggregators' ? null : filters.aggregator,
//     //             qbox_entity_ids: filters.location == 'All Locations' ? null : filters.location,
//     //             restaurantSno: filters.restaurant == 'All Restaurants' ? null : filters.restaurant,
//     //             orderStatusCd: filters.status == 'All Statuses' ? null : filters.status,
//     //         }));
//     //     } catch (error) {
//     //         toast.error('Failed to fetch orders');
//     //     } finally {
//     //         setIsLoading(false);
//     //     }
//     // };

//     return (
//         <div className="min-h-screen">
//             <div className="custom-gradient-left h-32" />

//             <div className={`-mt-24  ${isHovered ? 'pl-32 pr-14 ' : 'pl-16 pr-14 '}`}>
//                 {/* Header Section */}
//                 <div className="max-w-8xl mx-auto">
//                     <div className="bg-white rounded-2xl shadow-lg p-6">

//                         <div className="flex items-center gap-4  rounded-xl">
//                             <div className="low-bg-color p-3 rounded-xl">
//                                 <ChartNoAxesColumnIncreasing className="w-8 h-8 text-color" />
//                             </div>
//                             <div>
//                                 <h1 className="text-3xl font-bold text-gray-800">Sales Report</h1>
//                                 <p className="text-gray-600">Manage and track your Sales Reports</p>
//                             </div>
//                         </div>
//                     </div>
//                     {/* <ChartNoAxesColumnIncreasing /> */}
//                     {/* Filters Section */}
//                     <div className="bg-white rounded-xl shadow-md p-8 mt-4 mb-8">
//                         <div className="flex items-center gap-3 mb-6">
//                             <div className="h-8 w-1 bg-color rounded-full"></div>
//                             <h2 className="text-xl font-semibold text-gray-800">Search Filters</h2>
//                         </div>

//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                             <Select
//                                 label="Delivery Aggregator"
//                                 value={filters.aggregator}
//                                 onChange={(value) => setFilters(prev => ({ ...prev, aggregator: value }))}
//                                 options={[
//                                     { label: 'All Aggregators', value: null },
//                                     ...deliveryPartnerList.map(deliveryPartner => ({
//                                         label: deliveryPartner.partnerName,
//                                         value: deliveryPartner.deliveryPartnerSno
//                                     }))
//                                 ]}
//                                 className="w-full transition-all duration-200 "
//                             />
//                             <Select
//                                 label="Location"
//                                 value={filters.location}
//                                 onChange={(value) => setFilters(prev => ({ ...prev, location: value }))}
//                                 options={[
//                                     { label: 'All Locations', value: null },
//                                     ...qboxEntityList.map(loc => ({
//                                         label: loc.qboxEntityName,
//                                         value: loc.qboxEntitySno
//                                     }))
//                                 ]}
//                                 className="w-full transition-all duration-200 "
//                             />
//                             <Select
//                                 label="Restaurant"
//                                 value={filters.restaurant}
//                                 onChange={(value) => setFilters(prev => ({ ...prev, restaurant: value }))}
//                                 options={[
//                                     { label: 'All Restaurants', value: null },
//                                     ...restaurantList.map(loc => ({
//                                         label: loc.restaurantName,
//                                         value: loc.restaurantSno
//                                     }))
//                                 ]}
//                                 className="w-full transition-all duration-200 "
//                             />
//                             <DatePicker
//                                 label="Order Date"
//                                 value={filters.date}
//                                 onChange={(value) => setFilters(prev => ({ ...prev, date: value }))}
//                                 className="w-full transition-all duration-200 "
//                             />
//                             <div className="flex items-end">
//                                 <button
//                                     className="w-full bg-color hover:bg-color active:bg-color
//                                      text-white px-6 py-2.5 rounded-lg flex items-center justify-center 
//                                      gap-2 transition-all duration-200 transform hover:scale-[1.02]
//                                      disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
//                                     onClick={handleSearch}
//                                     disabled={isLoading}
//                                 >
//                                     {isLoading ? (
//                                         <div className="animate-spin h-5 w-5 border-t-2 border-white rounded-full"></div>
//                                     ) : (
//                                         <>
//                                             <Search size={18} />
//                                             Search
//                                         </>
//                                     )}
//                                 </button>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Order Data Display */}
//                     {/* <div className="grid gap-6">
//                 {mockOrderData.length > 0 ? (
//                     mockOrderData.map((order, index) => (
//                         <LocationOrderCard
//                             key={index}
//                             orders={order} // updated to 'orders'
//                             index={index}
//                         />
//                     ))
//                 ) : (
//                     <div className="w-full text-center text-gray-500">No orders found</div>
//                 )}
//             </div> */}

//                     {/* <ReportCard data={salesReportList} /> */}


//                     {/* Orders Display Section - Updated styling */}
//                     <div className="space-y-6">
//                         {isLoading ? (
//                             <div className='flex flex-col items-center justify-center h-64 shadow-lg rounded-xl bg-white/50 backdrop-blur-sm border border-gray-100'>
//                                 <div className="animate-spin h-12 w-12 border-4 border-color border-t-transparent rounded-full mb-4" />
//                                 <h3 className='text-xl font-semibold text-gray-700 mb-2'>Loading Orders...</h3>
//                                 <p className='text-gray-500 text-center max-w-md'>
//                                     Please wait while we fetch your orders
//                                 </p>
//                             </div>
//                         ) : salesReportList?.length > 0 ? (
//                             // salesReportList.map((order: OrderData, index) => (
//                             <SalesReportCard data={salesReportList} />
//                             // ))
//                         ) : (
//                             <EmptyState />
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default SalesReport;


import { useState, useEffect } from 'react';
import DatePicker from '@components/DatePicker';
import { ChartNoAxesColumnIncreasing, ChevronDown, ChevronUp, Filter, RotateCcw } from 'lucide-react';
import { getAllQboxEntities } from '@state/qboxEntitySlice';
import { AppDispatch, RootState } from '@state/store';
import { useDispatch, useSelector } from 'react-redux';
import { getAllRestaurant } from '@state/restaurantSlice';
import { getAllDeliiveryPartner } from '@state/deliveryPartnerSlice';
import { toast } from 'react-toastify';
import Select from '@components/Select';
import { getSalesReport } from '@state/reportSlice';
import { SalesReportTable } from '@components/sales-report-table';
import { EmptyState } from '@view/Loader/Common widgets/empty_state';
import { DownloadButton } from '@components/download-csv';
import { getFromLocalStorage } from '@utils/storage';

interface QBoxLocation {
    qboxEntitySno: number;
    qboxEntityName: string;
    entityCode: string;
}

interface FilterState {
    aggregator: string | null;
    location: string | null;
    restaurant: string | null;
    sku: string | null;
    date: string;
    status: string | null;
}

interface SalesReportProps {
    isHovered: boolean;
}

const SalesReport: React.FC<SalesReportProps> = ({ isHovered }) => {
    // Initialize state and get user data at the top
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const qboxEntityIds = userData?.loginDetails?.qboxEntityDetails?.map(
        (entity: { qboxEntitySno: number }) => entity.qboxEntitySno
    ) || [];

    const [roleName, setRoleName] = useState<string | null>(null);
    const [filters, setFilters] = useState<FilterState>({
        aggregator: null,
        location: null,
        restaurant: null,
        sku: null,
        date: '',
        status: null
    });
    const [isLoading, setIsLoading] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [filterKey, setFilterKey] = useState(0);

    const dispatch = useDispatch<AppDispatch>();
    const { qboxEntityList, qboxEntitySno } = useSelector(
        (state: RootState) => state.qboxEntity
    );
    const { restaurantList } = useSelector(
        (state: RootState) => state.restaurant
    );
    const { deliveryPartnerList } = useSelector(
        (state: RootState) => state.deliveryPartners
    );
    const { salesReportList } = useSelector(
        (state: RootState) => state.reportSlice
    );
    const { RestaurantFoodList } = useSelector((state: RootState) => state.restaurantFoodSku);

    // Load role data on component mount
    useEffect(() => {
        const loadUserData = () => {
            try {
                const storedData = getFromLocalStorage('user');
                if (!storedData) return;
                
                if (storedData.loginDetails?.roleName) {
                    setRoleName(storedData.loginDetails.roleName);
                }
            } catch (err) {
                console.error('Error loading user data:', err);
            }
        };
        loadUserData();
    }, []);

    // Initial data fetch
    useEffect(() => {
        const fetchInitialData = async () => {
            const currentDate = new Date().toISOString().split('T')[0];
            const payload = roleName === 'Supervisor'
                ? { qbox_entity_ids: qboxEntityIds }
                : {};
                
            await dispatch(getSalesReport(payload));
        };

        if (roleName && (roleName === 'Supervisor' ? qboxEntityIds.length > 0 : true)) {
            fetchInitialData();
        }
    }, [roleName, qboxEntityIds, dispatch]);

    // Fetch supporting data
    useEffect(() => {
        const fetchLocations = async () => {
            try {
                dispatch(getAllQboxEntities(qboxEntitySno != '0' ? { qboxEntitySno: qboxEntitySno } : {}));
                dispatch(getAllRestaurant({}));
                dispatch(getAllDeliiveryPartner({}));
            } catch (error) {
                console.error('Error fetching locations:', error);
            }
        };
        fetchLocations();
    }, [dispatch, qboxEntitySno]);

    const handleSearch = async () => {
        setIsLoading(true);

        const convertToArray = (value: string | null) => {
            return value && value !== 'All Aggregators' && value !== 'All Locations' && value !== 'All Restaurants'
                ? [parseInt(value)]
                : null;
        };

        try {
            const queryParams = {
                delivery_partner_ids: convertToArray(filters.aggregator),
                qbox_entity_ids: roleName === 'Supervisor'
                    ? qboxEntityIds  // Use supervisor's qboxEntityIds
                    : convertToArray(filters.location),
                restaurant_ids: convertToArray(filters.restaurant),
                restaurant_sku_ids: convertToArray(filters.sku),
                order_date: filters.date || null
            };

            await dispatch(getSalesReport(queryParams));
        } catch (error) {
            toast.error('Failed to fetch orders');
        } finally {
            setIsLoading(false);
        }
    };

    const resetFilters = async () => {
        const currentDate = new Date().toISOString().split('T')[0];

        setFilters({
            aggregator: null,
            location: null,
            restaurant: null,
            sku: null,
            date: currentDate,
            status: null
        });

        setFilterKey(prev => prev + 1);
        setIsLoading(true);

        try {
            const payload = {
                order_date: currentDate,
                qbox_entity_ids: roleName === 'Supervisor' ? qboxEntityIds : null,
                delivery_partner_ids: null,
                restaurant_ids: null,
                restaurant_sku_ids: null
            };

            await dispatch(getSalesReport(payload));
        } catch (error) {
            console.error('Reset search error:', error);
            toast.error('Failed to fetch orders');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <div className="custom-gradient-left h-32" />
            <div className={`-mt-24 ${isHovered ? 'pl-32 pr-14' : 'pl-16 pr-14'}`}>
                <div className="max-w-8xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                            <div className="flex items-center gap-4 rounded-xl">
                                <div className="low-bg-color p-3 rounded-xl">
                                    <ChartNoAxesColumnIncreasing className="w-8 h-8 text-color" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800">Sales Report</h1>
                                    <p className="text-gray-600">Manage and track your Sales Reports</p>
                                </div>
                            </div>
                            <div className="flex justify-end space-x-3">
                                {(roleName && ['Super Admin', 'Aggregator Admin'].includes(roleName)) && (
                                    <DownloadButton
                                        data={salesReportList}
                                        fileName={`sales_report_${new Date().toISOString().split('T')[0]}`}
                                        buttonText="Export Report"
                                        exportType="excel"
                                        columns={[
                                            { key: 'order_date', title: 'Order Date', format: (value) => value || 'N/A' },
                                            { key: 'restaurant_name', title: 'Restaurant', format: (value) => value || 'N/A' },
                                            { key: 'qbox_entity_name', title: 'Location', format: (value) => value || 'N/A' },
                                            { key: 'delivery_partner_name', title: 'Aggregator', format: (value) => value || 'N/A' },
                                        ]}
                                        disabled={!salesReportList?.length || isLoading}
                                        isLoading={isLoading}
                                    />
                                )}
                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm transition-colors"
                                >
                                    <Filter size={16} className="mr-2" />
                                    Filters
                                    {showFilters ? <ChevronUp size={16} className="ml-2" /> : <ChevronDown size={16} className="ml-2" />}
                                </button>
                            </div>
                        </div>

                        {showFilters && (
                            <div className="mt-6 bg-gray-50/50 backdrop-blur-sm rounded-lg border border-gray-200 p-6 shadow-sm">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" key={filterKey}>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Delivery Aggregator</label>
                                        <Select
                                            label=""
                                            value={filters.aggregator}
                                            onChange={(value) => setFilters(prev => ({ ...prev, aggregator: value }))}
                                            options={[
                                                { label: 'All Aggregators', value: null },
                                                ...deliveryPartnerList.map(dp => ({
                                                    label: dp.partnerName,
                                                    value: dp.deliveryPartnerSno.toString()
                                                }))
                                            ]}
                                            className="w-full transition-all duration-200"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Location</label>
                                        <div className={roleName === 'Supervisor' ? 'opacity-50 cursor-not-allowed' : ''}>
                                            <Select
                                                label=""
                                                value={filters.location}
                                                onChange={(value) => setFilters(prev => ({ ...prev, location: value }))}
                                                options={[
                                                    { label: 'All Locations', value: null },
                                                    ...(roleName === 'Supervisor'
                                                        ? qboxEntityList
                                                            .filter(loc => qboxEntityIds.includes(loc.qboxEntitySno))
                                                            .map(loc => ({
                                                                label: loc.qboxEntityName,
                                                                value: loc.qboxEntitySno.toString()
                                                            }))
                                                        : qboxEntityList.map(loc => ({
                                                            label: loc.qboxEntityName,
                                                            value: loc.qboxEntitySno.toString()
                                                        }))
                                                    )
                                                ]}
                                                className="w-full transition-all duration-200"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Restaurant</label>
                                        <Select
                                            label=""
                                            value={filters.restaurant}
                                            onChange={(value) => setFilters(prev => ({ ...prev, restaurant: value }))}
                                            options={[
                                                { label: 'All Restaurants', value: null },
                                                ...restaurantList.map(res => ({
                                                    label: res.restaurantName,
                                                    value: res.restaurantSno.toString()
                                                }))
                                            ]}
                                            className="w-full transition-all duration-200"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Restaurant SKU</label>
                                        <Select
                                            label=""
                                            value={filters.sku}
                                            onChange={(value) => setFilters(prev => ({ ...prev, sku: value }))}
                                            options={[
                                                { label: 'All SKUs', value: null },
                                                ...RestaurantFoodList.map(sku => ({
                                                    label: sku.restaurantFoodSku,
                                                    value: sku.restaurantFoodSkuSno.toString()
                                                }))
                                            ]}
                                            className="w-full transition-all duration-200"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-between mt-4">
                                    <div className="space-y-2 w-auto">
                                        <label className="text-sm font-medium text-gray-700">Order Date</label>
                                        <DatePicker
                                            value={filters.date}
                                            onChange={(value) => setFilters(prev => ({ ...prev, date: value }))}
                                            className="w-full transition-all duration-200"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <div className='mr-3'>
                                            <button
                                                onClick={resetFilters}
                                                className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500/20 transition-colors"
                                            >
                                                <RotateCcw size={16} className="mr-2" />
                                                Reset
                                            </button>
                                        </div>
                                        <div>
                                            <button
                                                onClick={handleSearch}
                                                className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-white bg-color border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
                                            >
                                                <Filter size={16} className="mr-2" />
                                                Apply Filters
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-6 mt-8">
                        {isLoading ? (
                            <div className='flex flex-col items-center justify-center h-64 shadow-lg rounded-xl bg-white/50 backdrop-blur-sm border border-gray-100'>
                                <div className="animate-spin h-12 w-12 border-4 border-color border-t-transparent rounded-full mb-4" />
                                <h3 className='text-xl font-semibold text-gray-700 mb-2'>Loading Orders...</h3>
                                <p className='text-gray-500 text-center max-w-md'>
                                    Please wait while we fetch your orders
                                </p>
                            </div>
                        ) : salesReportList?.length > 0 ? (
                            <SalesReportTable
                                data={salesReportList}
                                loading={isLoading}
                                onResetFilters={resetFilters}
                            />
                        ) : (
                            <EmptyState />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SalesReport;