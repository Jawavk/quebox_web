// import { useState, useEffect } from 'react';
// import { LocationOrderCard } from '../components/LocationOrderCard';
// import Select from '../components/Select';
// import DatePicker from '@components/DatePicker';
// import { FileText, Search } from 'lucide-react';
// import { apiService } from '../services/apiService';
// import { getAllQboxEntities } from '@state/qboxEntitySlice';
// import { AppDispatch, RootState } from '@state/store';
// import { useDispatch } from 'react-redux';
// import { useSelector } from 'react-redux';
// import { getAllRestaurant, getPartnerOrderDashboardDetails } from '@state/restaurantSlice';
// import { getAllDeliiveryPartner, getPurchaseOrderStatus } from '@state/deliveryPartnerSlice';
// import { toast } from 'react-toastify';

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
//     ordered_by: number;
//     order_items: any[];
//     meal_time_cd: number;
//     ordered_time: string;
//     partner_code: string;
//     partner_name: string;
//     restaurant_sno: number;
//     order_status_cd: number;
//     qbox_entity_sno: number;
//     qbox_entity_name: string;
//     order_active_flag: boolean;
//     order_description: string;
//     purchase_order_sno: number;
//     delivery_partner_sno: number;
//     partner_purchase_order_id: string;
//     logo: string;
// }

// interface AggregatedDashboardProps {
//     isHovered: any;
// }
// const AggregatedDashboard: React.FC<AggregatedDashboardProps> = ({ isHovered }) => {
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
//     console.log(partnerOrderDashboardDetails)
//     const [filters, setFilters] = useState<FilterState>({
//         aggregator: null,
//         location: null,
//         restaurant: null,
//         date: new Date().toISOString().split('T')[0],
//         status: null
//     });
//     const [isLoading, setIsLoading] = useState(false);

//     useEffect(() => {
//         fetchLocations();
//         const intervalId = setInterval(fetchLocations, 10000000000);

//         return () => clearInterval(intervalId);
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
//             dispatch(getPurchaseOrderStatus({ codeType: 'order_status_cd' }));
//         } catch (error) {
//             console.error('Error fetching locations:', error);
//         }
//     };

//     const handleSearch = async () => {
//         setIsLoading(true);
//         console.log(filters.aggregator)
//         try {
//             await dispatch(getPartnerOrderDashboardDetails({
//                 deliveryPartnerSno: filters.aggregator == 'All Aggregators' ? null : filters.aggregator,
//                 qboxEntitySno: filters.location == 'All Locations' ? null : filters.location,
//                 restaurantSno: filters.restaurant == 'All Restaurants' ? null : filters.restaurant,
//                 orderStatusCd: filters.status == 'All Statuses' ? null : filters.status,
//                 orderDate: filters.date
//             }));
//         } catch (error) {
//             toast.error('Failed to fetch orders');
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     return (
//         <div className="min-h-screen bg-gray-50 ">
//             <div className={`${isHovered ? 'pl-32 pr-14 p-12' : 'pl-16 pr-14 p-12'}`}>
//                 {/* Header Section */}
//                 <div className="mb-8">
//                     <h1 className="text-3xl font-bold text-gray-800">Order Dashboard</h1>
//                     <p className="text-gray-600">Manage and track your orders across locations</p>
//                 </div>

//                 {/* Filters Section - Updated to 3 per row */}
//                 <div className="bg-white rounded-xl shadow-md p-8 mb-8">
//                     <div className="flex items-center gap-3 mb-6">
//                         <div className="h-8 w-1 bg-green-600 rounded-full"></div>
//                         <h2 className="text-xl font-semibold text-gray-800">Search Filters</h2>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                         {/* First Row */}
//                         <Select
//                             label="Delivery Aggregator"
//                             value={filters.aggregator}
//                             onChange={(value) => setFilters(prev => ({ ...prev, aggregator: value }))}
//                             options={[
//                                 { label: 'All Aggregators', value: null },
//                                 ...deliveryPartnerList.map(deliveryPartner => ({
//                                     label: deliveryPartner.partnerName,
//                                     value: deliveryPartner.deliveryPartnerSno
//                                 }))
//                             ]}
//                             className="w-full transition-all duration-200 hover:border-green-500"
//                         />
//                         <Select
//                             label="Location"
//                             value={filters.location}
//                             onChange={(value) => setFilters(prev => ({ ...prev, location: value }))}
//                             options={[
//                                 { label: 'All Locations', value: null },
//                                 ...qboxEntityList.map(loc => ({
//                                     label: loc.qboxEntityName,
//                                     value: loc.qboxEntitySno
//                                 }))
//                             ]}
//                             className="w-full transition-all duration-200 hover:border-green-500"
//                         />
//                         <Select
//                             label="Restaurant"
//                             value={filters.restaurant}
//                             onChange={(value) => setFilters(prev => ({ ...prev, restaurant: value }))}
//                             options={[
//                                 { label: 'All Restaurants', value: null },
//                                 ...restaurantList.map(loc => ({
//                                     label: loc.restaurantName,
//                                     value: loc.restaurantSno
//                                 }))
//                             ]}
//                             className="w-full transition-all duration-200 hover:border-green-500"
//                         />

//                         {/* Second Row */}
//                         <DatePicker
//                             label="Transaction Date"
//                             value={filters.date}
//                             onChange={(value) => setFilters(prev => ({ ...prev, date: value }))}
//                             className="w-full transition-all duration-200 hover:border-green-500"
//                         />
//                         <Select
//                             label="Order Status"
//                             value={filters.status}
//                             onChange={(value) => setFilters(prev => ({ ...prev, status: value }))}
//                             options={[
//                                 { label: 'All Statuses', value: null },
//                                 ...purchaseOrderStatusList.map(status => ({
//                                     label: status.cdValue,
//                                     value: status.codesDtlSno
//                                 }))
//                             ]}
//                             className="w-full transition-all duration-200 hover:border-green-500"
//                         />
//                         <div className="flex items-end">
//                             <button
//                                 className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 
//                                      text-white px-6 py-2.5 rounded-lg flex items-center justify-center 
//                                      gap-2 transition-all duration-200 transform hover:scale-[1.02]
//                                      disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
//                                 onClick={handleSearch}
//                                 disabled={isLoading}
//                             >
//                                 {isLoading ? (
//                                     <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
//                                 ) : (
//                                     <Search className="h-5 w-5" />
//                                 )}
//                                 <span className="font-medium">{isLoading ? 'Searching...' : 'Search Orders'}</span>
//                             </button>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Orders Display Section - Updated styling */}
//                 <div className="space-y-6">
//                     {isLoading ? (
//                         <div className='flex flex-col items-center justify-center h-64 shadow-lg rounded-xl bg-white/50 backdrop-blur-sm border border-gray-100'>
//                             <div className="animate-spin h-12 w-12 border-4 border-green-600 border-t-transparent rounded-full mb-4" />
//                             <h3 className='text-xl font-semibold text-gray-700 mb-2'>Loading Orders...</h3>
//                             <p className='text-gray-500 text-center max-w-md'>
//                                 Please wait while we fetch your orders
//                             </p>
//                         </div>
//                     ) : partnerOrderDashboardDetails?.length > 0 ? (
//                         partnerOrderDashboardDetails.map((order: OrderData, index) => (
//                             <LocationOrderCard
//                                 key={index}
//                                 location={order.qbox_entity_name}
//                                 orders={[{
//                                     inawrdOrderId: order.partner_purchase_order_id,
//                                     restaurant: order.partner_name,
//                                     orderStatus: order.order_status_cd,
//                                     deliveryPartner: order.delivery_partner_sno,
//                                     logo: order.logo,
//                                     items: order.order_items.map((item: any) => ({
//                                         name: item.partner_food_description,
//                                         quantity: item.order_quantity,
//                                     }))
//                                 }]}
//                             />
//                         ))
//                     ) : (
//                         <div className='flex flex-col items-center justify-center h-64 shadow-lg rounded-xl bg-white/50 backdrop-blur-sm border border-gray-100'>
//                             <FileText className='h-16 w-16 text-gray-300 mb-4 animate-pulse' />
//                             <h3 className='text-xl font-semibold text-gray-700 mb-2'>No Orders Found</h3>
//                             <p className='text-gray-500 text-center max-w-md'>
//                                 Try adjusting your filters or selecting a different date range to view orders
//                             </p>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }
// export default AggregatedDashboard;






// import React, { useState, useEffect } from 'react';
// import {
//     Package,
//     ShoppingCart,
//     XCircle,
//     Clock,
//     Truck,
//     MapPin,
//     User,
//     Bell,
//     TrendingUp,
//     TrendingDown,
//     AlertCircle,
//     Calendar,
//     BarChart3,
//     Activity,
//     Target,
//     Award,
//     CheckCircle,
//     ArrowUp,
//     ArrowDown,
//     Filter,
//     Download,
//     RefreshCw,
//     ChevronDown,
//     ChevronUp,
//     Store,
//     Eye,
//     Search
// } from 'lucide-react';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '@state/store';
// import { getDashboardAnalytics } from '@state/superAdminDashboardSlice';


// interface AggregatorDashboardProps {
//     isHovered: any;
// }

// const AggregatorDashboard: React.FC<AggregatorDashboardProps> = ({ isHovered }) => {
//     const [animatedStats, setAnimatedStats] = useState({
//         totalSKUs: 0,
//         totalOrders: 0,
//         totalRejects: 0,
//         avgDeliveryTime: 0,
//         timeInDateStore: 0,
//         timeInQuebox: 0,
//         rejectedOrders: 0
//     });

//     const dispatch = useDispatch<AppDispatch>();
//     const [isLoading, setIsLoading] = useState(true);
//     const [showRejectsBreakdown, setShowRejectsBreakdown] = useState(false);
//     const [selectedDay, setSelectedDay] = useState('Today');
//     const [selectedDayWiseFilter, setSelectedDayWiseFilter] = useState('This Week');
//     const [selectedDayForSummary, setSelectedDayForSummary] = useState('All Days');

//     useEffect(() => {
//         const animateStats = () => {
//             const targets = {
//                 totalSKUs: 513000,
//                 totalOrders: 124567,
//                 totalRejects: 1247, // Changed from totalProjects
//                 avgDeliveryTime: 3.2,
//                 timeInDateStore: 1.8, // Changed from dockTime
//                 timeInQuebox: 2.1, // Changed from outzoneTime
//                 rejectedOrders: 2134
//             };

//             const duration = 2000;
//             const steps = 60;
//             const stepTime = duration / steps;

//             let step = 0;
//             const timer = setInterval(() => {
//                 step++;
//                 setAnimatedStats({
//                     totalSKUs: Math.floor((targets.totalSKUs * step) / steps),
//                     totalOrders: Math.floor((targets.totalOrders * step) / steps),
//                     totalRejects: Math.floor((targets.totalRejects * step) / steps),
//                     avgDeliveryTime: parseFloat(((targets.avgDeliveryTime * step) / steps).toFixed(1)),
//                     timeInDateStore: parseFloat(((targets.timeInDateStore * step) / steps).toFixed(1)),
//                     timeInQuebox: parseFloat(((targets.timeInQuebox * step) / steps).toFixed(1)),
//                     rejectedOrders: Math.floor((targets.rejectedOrders * step) / steps)
//                 });

//                 if (step >= steps) {
//                     clearInterval(timer);
//                     setIsLoading(false);
//                 }
//             }, stepTime);
//         };

//         const timeout = setTimeout(animateStats, 500);
//         return () => clearTimeout(timeout);
//     }, []);

//     useEffect(() => {
//         const params = getApiParams();
//         dispatch(getDashboardAnalytics(params));

//     }, [dispatch, selectedDay, selectedDayWiseFilter, selectedDayForSummary]);

//     const getApiParams = () => {
//         const today = new Date().toISOString().split('T')[0];
//         const params: any = {};

//         if (selectedDay === 'Today') {
//             params.start_date = today;
//             params.end_date = today;
//         } else if (selectedDay === 'Yesterday') {
//             const yesterday = new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0];
//             params.start_date = yesterday;
//             params.end_date = yesterday;
//         } else if (selectedDay === 'This Week') {
//             const startOfWeek = new Date(new Date().setDate(new Date().getDate() - new Date().getDay())).toISOString().split('T')[0];
//             params.start_date = startOfWeek;
//             params.end_date = today;
//         }

//         if (selectedDayForSummary !== 'All Days') {
//             params.day_of_week = selectedDayForSummary.toLowerCase();
//         }

//         if (selectedDayWiseFilter === 'Last Week') {
//             const startOfLastWeek = new Date(new Date().setDate(new Date().getDate() - new Date().getDay() - 7)).toISOString().split('T')[0];
//             const endOfLastWeek = new Date(new Date().setDate(new Date().getDate() - new Date().getDay() - 1)).toISOString().split('T')[0];
//             params.start_date = startOfLastWeek;
//             params.end_date = endOfLastWeek;
//         }

//         return params;
//     };

//     // Day-wise data for filtering
//     const dayWiseItemData = {
//         'Today': {
//             fastest: [
//                 { rank: 1, item: "Basmati Rice Premium", orders: 12540, trend: "+15%", category: "Grains" },
//                 { rank: 2, item: "Cooking Oil 1L", orders: 9876, trend: "+12%", category: "Oils" },
//                 { rank: 3, item: "Wheat Flour 5kg", orders: 8765, trend: "+8%", category: "Flour" },
//                 { rank: 4, item: "Sugar 1kg", orders: 7654, trend: "+5%", category: "Sweeteners" },
//                 { rank: 5, item: "Tea Leaves Premium", orders: 6543, trend: "+3%", category: "Beverages" }
//             ],
//             slowest: [
//                 { rank: 1, item: "Organic Quinoa 500g", orders: 45, trend: "-5%", category: "Organic" },
//                 { rank: 2, item: "Exotic Mushrooms", orders: 78, trend: "-3%", category: "Vegetables" },
//                 { rank: 3, item: "Imported Cheese Block", orders: 124, trend: "-2%", category: "Dairy" },
//                 { rank: 4, item: "Specialty Vinegar", orders: 156, trend: "-1%", category: "Condiments" },
//                 { rank: 5, item: "Artisan Honey", orders: 189, trend: "0%", category: "Natural" }
//             ]
//         },
//         'Yesterday': {
//             fastest: [
//                 { rank: 1, item: "Cooking Oil 1L", orders: 11200, trend: "+18%", category: "Oils" },
//                 { rank: 2, item: "Basmati Rice Premium", orders: 10800, trend: "+14%", category: "Grains" },
//                 { rank: 3, item: "Sugar 1kg", orders: 8900, trend: "+10%", category: "Sweeteners" },
//                 { rank: 4, item: "Wheat Flour 5kg", orders: 7200, trend: "+6%", category: "Flour" },
//                 { rank: 5, item: "Lentils Mix", orders: 5800, trend: "+4%", category: "Pulses" }
//             ],
//             slowest: [
//                 { rank: 1, item: "Truffle Oil", orders: 23, trend: "-8%", category: "Specialty" },
//                 { rank: 2, item: "Organic Quinoa 500g", orders: 56, trend: "-6%", category: "Organic" },
//                 { rank: 3, item: "Premium Nuts", orders: 89, trend: "-4%", category: "Snacks" },
//                 { rank: 4, item: "Exotic Mushrooms", orders: 134, trend: "-2%", category: "Vegetables" },
//                 { rank: 5, item: "Specialty Vinegar", orders: 167, trend: "-1%", category: "Condiments" }
//             ]
//         },
//         'This Week': {
//             fastest: [
//                 { rank: 1, item: "Basmati Rice Premium", orders: 87640, trend: "+16%", category: "Grains" },
//                 { rank: 2, item: "Cooking Oil 1L", orders: 69132, trend: "+13%", category: "Oils" },
//                 { rank: 3, item: "Wheat Flour 5kg", orders: 61355, trend: "+9%", category: "Flour" },
//                 { rank: 4, item: "Sugar 1kg", orders: 53578, trend: "+7%", category: "Sweeteners" },
//                 { rank: 5, item: "Tea Leaves Premium", orders: 45801, trend: "+5%", category: "Beverages" }
//             ],
//             slowest: [
//                 { rank: 1, item: "Organic Quinoa 500g", orders: 315, trend: "-7%", category: "Organic" },
//                 { rank: 2, item: "Exotic Mushrooms", orders: 546, trend: "-5%", category: "Vegetables" },
//                 { rank: 3, item: "Imported Cheese Block", orders: 868, trend: "-3%", category: "Dairy" },
//                 { rank: 4, item: "Specialty Vinegar", orders: 1092, trend: "-2%", category: "Condiments" },
//                 { rank: 5, item: "Artisan Honey", orders: 1323, trend: "-1%", category: "Natural" }
//             ]
//         }
//     };

//     // Enhanced day-wise data with more details
//     const dayWiseDetailedData = {
//         'This Week': {
//             fastest: [
//                 {
//                     day: "Monday",
//                     date: "Dec 16, 2024",
//                     items: [
//                         { name: "Basmati Rice Premium", orders: 2340, trend: "+15%", category: "Grains", growth: "high" },
//                         { name: "Cooking Oil 1L", orders: 1890, trend: "+12%", category: "Oils", growth: "high" },
//                         { name: "Wheat Flour 5kg", orders: 1567, trend: "+8%", category: "Flour", growth: "medium" },
//                         { name: "Sugar 1kg", orders: 1234, trend: "+5%", category: "Sweeteners", growth: "medium" },
//                         { name: "Tea Leaves Premium", orders: 987, trend: "+3%", category: "Beverages", growth: "low" }
//                     ]
//                 },
//                 {
//                     day: "Tuesday",
//                     date: "Dec 17, 2024",
//                     items: [
//                         { name: "Cooking Oil 1L", orders: 2100, trend: "+18%", category: "Oils", growth: "high" },
//                         { name: "Basmati Rice Premium", orders: 1980, trend: "+14%", category: "Grains", growth: "high" },
//                         { name: "Lentils Mix", orders: 1456, trend: "+10%", category: "Pulses", growth: "medium" },
//                         { name: "Spices Mix", orders: 1123, trend: "+7%", category: "Spices", growth: "medium" },
//                         { name: "Wheat Flour 5kg", orders: 890, trend: "+4%", category: "Flour", growth: "low" }
//                     ]
//                 },
//                 {
//                     day: "Wednesday",
//                     date: "Dec 18, 2024",
//                     items: [
//                         { name: "Wheat Flour 5kg", orders: 2234, trend: "+20%", category: "Flour", growth: "high" },
//                         { name: "Sugar 1kg", orders: 1876, trend: "+16%", category: "Sweeteners", growth: "high" },
//                         { name: "Basmati Rice Premium", orders: 1654, trend: "+11%", category: "Grains", growth: "medium" },
//                         { name: "Cooking Oil 1L", orders: 1432, trend: "+8%", category: "Oils", growth: "medium" },
//                         { name: "Salt 1kg", orders: 1098, trend: "+5%", category: "Seasonings", growth: "low" }
//                     ]
//                 },
//                 {
//                     day: "Thursday",
//                     date: "Dec 19, 2024",
//                     items: [
//                         { name: "Tea Leaves Premium", orders: 2456, trend: "+22%", category: "Beverages", growth: "high" },
//                         { name: "Basmati Rice Premium", orders: 2123, trend: "+17%", category: "Grains", growth: "high" },
//                         { name: "Cooking Oil 1L", orders: 1789, trend: "+13%", category: "Oils", growth: "medium" },
//                         { name: "Wheat Flour 5kg", orders: 1456, trend: "+9%", category: "Flour", growth: "medium" },
//                         { name: "Rice (Regular)", orders: 1234, trend: "+6%", category: "Grains", growth: "low" }
//                     ]
//                 },
//                 {
//                     day: "Friday",
//                     date: "Dec 20, 2024",
//                     items: [
//                         { name: "Basmati Rice Premium", orders: 2678, trend: "+25%", category: "Grains", growth: "high" },
//                         { name: "Cooking Oil 1L", orders: 2234, trend: "+19%", category: "Oils", growth: "high" },
//                         { name: "Wheat Flour 5kg", orders: 1876, trend: "+14%", category: "Flour", growth: "medium" },
//                         { name: "Sugar 1kg", orders: 1543, trend: "+10%", category: "Sweeteners", growth: "medium" },
//                         { name: "Tea Leaves Premium", orders: 1321, trend: "+7%", category: "Beverages", growth: "low" }
//                     ]
//                 }
//             ],
//             slowest: [
//                 {
//                     day: "Monday",
//                     date: "Dec 16, 2024",
//                     items: [
//                         { name: "Organic Quinoa 500g", orders: 12, trend: "-5%", category: "Organic", growth: "declining" },
//                         { name: "Exotic Mushrooms", orders: 18, trend: "-3%", category: "Vegetables", growth: "declining" },
//                         { name: "Imported Cheese Block", orders: 23, trend: "-2%", category: "Dairy", growth: "declining" },
//                         { name: "Specialty Vinegar", orders: 31, trend: "-1%", category: "Condiments", growth: "stable" },
//                         { name: "Artisan Honey", orders: 45, trend: "0%", category: "Natural", growth: "stable" }
//                     ]
//                 },
//                 {
//                     day: "Tuesday",
//                     date: "Dec 17, 2024",
//                     items: [
//                         { name: "Exotic Mushrooms", orders: 15, trend: "-8%", category: "Vegetables", growth: "declining" },
//                         { name: "Organic Quinoa 500g", orders: 21, trend: "-6%", category: "Organic", growth: "declining" },
//                         { name: "Truffle Oil", orders: 28, trend: "-4%", category: "Specialty", growth: "declining" },
//                         { name: "Imported Nuts", orders: 34, trend: "-2%", category: "Snacks", growth: "stable" },
//                         { name: "Specialty Tea", orders: 42, trend: "-1%", category: "Beverages", growth: "stable" }
//                     ]
//                 },
//                 {
//                     day: "Wednesday",
//                     date: "Dec 18, 2024",
//                     items: [
//                         { name: "Imported Cheese Block", orders: 19, trend: "-7%", category: "Dairy", growth: "declining" },
//                         { name: "Specialty Vinegar", orders: 25, trend: "-5%", category: "Condiments", growth: "declining" },
//                         { name: "Organic Quinoa 500g", orders: 32, trend: "-3%", category: "Organic", growth: "declining" },
//                         { name: "Exotic Mushrooms", orders: 38, trend: "-1%", category: "Vegetables", growth: "stable" },
//                         { name: "Premium Spices", orders: 46, trend: "0%", category: "Spices", growth: "stable" }
//                     ]
//                 },
//                 {
//                     day: "Thursday",
//                     date: "Dec 19, 2024",
//                     items: [
//                         { name: "Artisan Honey", orders: 17, trend: "-9%", category: "Natural", growth: "declining" },
//                         { name: "Organic Quinoa 500g", orders: 24, trend: "-7%", category: "Organic", growth: "declining" },
//                         { name: "Exotic Mushrooms", orders: 29, trend: "-5%", category: "Vegetables", growth: "declining" },
//                         { name: "Imported Cheese Block", orders: 35, trend: "-3%", category: "Dairy", growth: "stable" },
//                         { name: "Specialty Oil", orders: 41, trend: "-1%", category: "Oils", growth: "stable" }
//                     ]
//                 },
//                 {
//                     day: "Friday",
//                     date: "Dec 20, 2024",
//                     items: [
//                         { name: "Organic Quinoa 500g", orders: 14, trend: "-10%", category: "Organic", growth: "declining" },
//                         { name: "Exotic Mushrooms", orders: 20, trend: "-8%", category: "Vegetables", growth: "declining" },
//                         { name: "Imported Cheese Block", orders: 26, trend: "-6%", category: "Dairy", growth: "declining" },
//                         { name: "Specialty Vinegar", orders: 33, trend: "-4%", category: "Condiments", growth: "stable" },
//                         { name: "Artisan Honey", orders: 39, trend: "-2%", category: "Natural", growth: "stable" }
//                     ]
//                 }
//             ]
//         },
//         'Last Week': {
//             fastest: [
//                 {
//                     day: "Monday",
//                     date: "Dec 9, 2024",
//                     items: [
//                         { name: "Rice (Regular)", orders: 2100, trend: "+12%", category: "Grains", growth: "high" },
//                         { name: "Wheat Flour 5kg", orders: 1800, trend: "+10%", category: "Flour", growth: "medium" },
//                         { name: "Cooking Oil 1L", orders: 1650, trend: "+8%", category: "Oils", growth: "medium" },
//                         { name: "Sugar 1kg", orders: 1400, trend: "+6%", category: "Sweeteners", growth: "low" },
//                         { name: "Lentils Mix", orders: 1200, trend: "+4%", category: "Pulses", growth: "low" }
//                     ]
//                 }
//             ],
//             slowest: [
//                 {
//                     day: "Monday",
//                     date: "Dec 9, 2024",
//                     items: [
//                         { name: "Premium Nuts", orders: 8, trend: "-12%", category: "Snacks", growth: "declining" },
//                         { name: "Specialty Tea", orders: 15, trend: "-8%", category: "Beverages", growth: "declining" },
//                         { name: "Organic Honey", orders: 22, trend: "-5%", category: "Natural", growth: "declining" },
//                         { name: "Imported Spices", orders: 28, trend: "-3%", category: "Spices", growth: "stable" },
//                         { name: "Gourmet Sauces", orders: 35, trend: "-1%", category: "Condiments", growth: "stable" }
//                     ]
//                 }
//             ]
//         }
//     };

//     // Detailed rejects breakdown data
//     const rejectsBreakdownData = {
//         stateWise: [
//             {
//                 state: "Maharashtra",
//                 count: 387,
//                 cities: [
//                     { city: "Mumbai", count: 234, hotels: ["Taj Mumbai", "ITC Grand Central", "The Oberoi"] },
//                     { city: "Pune", count: 98, hotels: ["JW Marriott Pune", "Hyatt Regency", "Conrad Pune"] },
//                     { city: "Nagpur", count: 55, hotels: ["Radisson Blu", "The Pride Hotel", "Tuli Imperial"] }
//                 ]
//             },
//             {
//                 state: "Delhi",
//                 count: 298,
//                 cities: [
//                     { city: "New Delhi", count: 189, hotels: ["The Imperial", "Taj Palace", "ITC Maurya"] },
//                     { city: "Gurgaon", count: 76, hotels: ["Oberoi Gurgaon", "Westin Gurgaon", "Hyatt Regency"] },
//                     { city: "Noida", count: 33, hotels: ["Radisson Blu", "Crowne Plaza", "Jaypee Greens"] }
//                 ]
//             },
//             {
//                 state: "Karnataka",
//                 count: 245,
//                 cities: [
//                     { city: "Bangalore", count: 167, hotels: ["ITC Gardenia", "Taj West End", "The Oberoi"] },
//                     { city: "Mysore", count: 45, hotels: ["Radisson Blu", "Royal Orchid", "Grand Mercure"] },
//                     { city: "Mangalore", count: 33, hotels: ["Goldfinch Hotel", "The Ocean Pearl", "Moti Mahal"] }
//                 ]
//             },
//             {
//                 state: "Tamil Nadu",
//                 count: 198,
//                 cities: [
//                     { city: "Chennai", count: 134, hotels: ["ITC Grand Chola", "Taj Coromandel", "The Leela Palace"] },
//                     { city: "Coimbatore", count: 42, hotels: ["Vivanta Coimbatore", "Le Meridien", "Radisson Blu"] },
//                     { city: "Madurai", count: 22, hotels: ["Heritage Madurai", "Sangam Hotel", "Royal Court"] }
//                 ]
//             }
//         ],
//         mostCommonReasons: [
//             { reason: "Address Verification Failed", count: 456, percentage: 36.6 },
//             { reason: "Customer Unavailable", count: 298, percentage: 23.9 },
//             { reason: "Payment Issues", count: 234, percentage: 18.8 },
//             { reason: "Product Out of Stock", count: 156, percentage: 12.5 },
//             { reason: "Delivery Time Mismatch", count: 103, percentage: 8.3 }
//         ]
//     };

//     const currentItems = dayWiseItemData[selectedDay] || dayWiseItemData['Today'];
//     const currentDayWiseData = dayWiseDetailedData[selectedDayWiseFilter] || dayWiseDetailedData['This Week'];

//     // Filter day-wise data based on selected day
//     const filteredDayWiseData = selectedDayForSummary === 'All Days'
//         ? currentDayWiseData
//         : {
//             fastest: currentDayWiseData.fastest.filter(dayData => dayData.day === selectedDayForSummary),
//             slowest: currentDayWiseData.slowest.filter(dayData => dayData.day === selectedDayForSummary)
//         };

//     const getGrowthColor = (growth: string) => {
//         switch (growth) {
//             case 'high': return 'text-green-600 bg-green-100';
//             case 'medium': return 'text-blue-600 bg-blue-100';
//             case 'low': return 'text-yellow-600 bg-yellow-100';
//             case 'declining': return 'text-red-600 bg-red-100';
//             case 'stable': return 'text-gray-600 bg-gray-100';
//             default: return 'text-gray-600 bg-gray-100';
//         }
//     };

//     return (
//         <div className={`${isHovered ? 'pl-16 pr-14' : 'pl-16 pr-14 p-12'}`}>
//             {/* <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"> */}
//             {/* Enhanced Header */}
//             {/* <header className="bg-white shadow-lg border-b-4 border-blue-600">
//                 <div className="max-w-7xl mx-auto px-6 py-4">
//                     <div className="flex justify-between items-center">
//                         <div className="flex items-center space-x-6">
//                             <div className="flex items-center space-x-3">
//                                 <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md">
//                                     AGGREGATOR ADMIN
//                                 </div>
//                                 <div className="h-8 w-px bg-gray-300"></div>
//                                 <div>
//                                     <h1 className="text-2xl font-bold text-gray-900">AGGE Dashboard</h1>
//                                     <p className="text-sm text-gray-600">Indian Logistics Management System</p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="flex items-center space-x-6">
//                             <div className="flex items-center space-x-4">
//                                 <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
//                                     <RefreshCw className="h-5 w-5" />
//                                 </button>
//                                 <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
//                                     <Download className="h-5 w-5" />
//                                 </button>
//                                 <div className="relative">
//                                     <Bell className="h-5 w-5 text-gray-500" />
//                                     <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
//                                 </div>
//                             </div>

//                             <div className="h-8 w-px bg-gray-300"></div>

//                             <div className="flex items-center space-x-3">
//                                 <div className="text-right">
//                                     <p className="text-sm font-medium text-gray-900">Welcome!</p>
//                                     <p className="text-xs text-gray-500">Last login: Today, 10:30 AM</p>
//                                 </div>
//                                 <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
//                                     <User className="h-5 w-5 text-white" />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>ader className="bg-white shadow-lg border-b-4 border-blue-600">
//                 <div className="max-w-7xl mx-auto px-6 py-4">
//                     <div className="flex justify-between items-center">
//                         <div className="flex items-center space-x-6">
//                             <div className="flex items-center space-x-3">
//                                 <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md">
//                                     AGGREGATOR ADMIN
//                                 </div>
//                                 <div className="h-8 w-px bg-gray-300"></div>
//                                 <div>
//                                     <h1 className="text-2xl font-bold text-gray-900">AGGE Dashboard</h1>
//                                     <p className="text-sm text-gray-600">Indian Logistics Management System</p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="flex items-center space-x-6">
//                             <div className="flex items-center space-x-4">
//                                 <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
//                                     <RefreshCw className="h-5 w-5" />
//                                 </button>
//                                 <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
//                                     <Download className="h-5 w-5" />
//                                 </button>
//                                 <div className="relative">
//                                     <Bell className="h-5 w-5 text-gray-500" />
//                                     <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
//                                 </div>
//                             </div>

//                             <div className="h-8 w-px bg-gray-300"></div>

//                             <div className="flex items-center space-x-3">
//                                 <div className="text-right">
//                                     <p className="text-sm font-medium text-gray-900">Welcome!</p>
//                                     <p className="text-xs text-gray-500">Last login: Today, 10:30 AM</p>
//                                 </div>
//                                 <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
//                                     <User className="h-5 w-5 text-white" />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </he
//                 </div>
//             </header> */}

//             <div className="mx-auto">
//                 {/* Top Metrics Section - 3 Cards */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//                     <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
//                         <div className="flex items-center justify-between">
//                             <div>
//                                 <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total SKUs - India</p>
//                                 <p className="text-3xl font-bold text-gray-900 mt-2">
//                                     {animatedStats.totalSKUs}
//                                 </p>
//                                 <div className="flex items-center mt-2">
//                                     <ArrowUp className="h-4 w-4 text-green-500 mr-1" />
//                                     <span className="text-sm text-green-600 font-medium">+2.5% from last month</span>
//                                 </div>
//                             </div>
//                             <div className="bg-blue-100 p-4 rounded-xl">
//                                 <Package className="h-8 w-8 text-blue-600" />
//                             </div>
//                         </div>
//                     </div>

//                     <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
//                         <div className="flex items-center justify-between">
//                             <div>
//                                 <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Orders - India</p>
//                                 <p className="text-3xl font-bold text-gray-900 mt-2">
//                                     {animatedStats.totalOrders}
//                                 </p>
//                                 <div className="flex items-center mt-2">
//                                     <ArrowUp className="h-4 w-4 text-green-500 mr-1" />
//                                     <span className="text-sm text-green-600 font-medium">+8.2% from last month</span>
//                                 </div>
//                             </div>
//                             <div className="bg-green-100 p-4 rounded-xl">
//                                 <ShoppingCart className="h-8 w-8 text-green-600" />
//                             </div>
//                         </div>
//                     </div>

//                     {/* Updated Total Rejects Card with Drill-down */}
//                     <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500 hover:shadow-xl transition-shadow">
//                         <div className="flex items-center justify-between">
//                             <div>
//                                 <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Rejects</p>
//                                 <p className="text-3xl font-bold text-gray-900 mt-2">
//                                     {animatedStats.totalRejects}
//                                 </p>
//                                 <div className="flex items-center mt-2">
//                                     <ArrowDown className="h-4 w-4 text-red-500 mr-1" />
//                                     <span className="text-sm text-red-600 font-medium">-1.2% from last month</span>
//                                 </div>
//                                 {animatedStats.totalRejects > 500 && (
//                                     <button
//                                         onClick={() => setShowRejectsBreakdown(!showRejectsBreakdown)}
//                                         className="mt-2 text-xs text-blue-600 hover:text-blue-800 flex items-center"
//                                     >
//                                         View Breakdown
//                                         {showRejectsBreakdown ? <ChevronUp className="h-3 w-3 ml-1" /> : <ChevronDown className="h-3 w-3 ml-1" />}
//                                     </button>
//                                 )}
//                             </div>
//                             <div className="bg-red-100 p-4 rounded-xl">
//                                 <XCircle className="h-8 w-8 text-red-600" />
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Rejects Breakdown Modal/Section */}
//                 {showRejectsBreakdown && animatedStats.totalRejects > 500 && (
//                     <div className="mb-8 bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
//                         <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
//                             <AlertCircle className="h-6 w-6 text-red-500 mr-2" />
//                             Detailed Rejects Breakdown
//                         </h3>

//                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                             {/* State and City wise breakdown */}
//                             <div>
//                                 <h4 className="text-lg font-semibold text-gray-800 mb-4">State & City wise Breakdown</h4>
//                                 <div className="space-y-4">
//                                     {rejectsBreakdownData.stateWise.map((state, index) => (
//                                         <div key={index} className="border border-gray-200 rounded-lg p-4">
//                                             <div className="flex justify-between items-center mb-3">
//                                                 <h5 className="font-semibold text-gray-900">{state.state}</h5>
//                                                 <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
//                                                     {state.count} rejects
//                                                 </span>
//                                             </div>
//                                             <div className="space-y-2">
//                                                 {state.cities.map((city, cityIndex) => (
//                                                     <div key={cityIndex} className="bg-gray-50 rounded p-3">
//                                                         <div className="flex justify-between items-center mb-2">
//                                                             <span className="font-medium text-gray-800">{city.city}</span>
//                                                             <span className="text-red-600 font-semibold">{city.count}</span>
//                                                         </div>
//                                                         <div className="text-xs text-gray-600">
//                                                             Top Hotels: {city.hotels.slice(0, 2).join(', ')}
//                                                             {city.hotels.length > 2 && ` +${city.hotels.length - 2} more`}
//                                                         </div>
//                                                     </div>
//                                                 ))}
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>

//                             {/* Most Common Reasons */}
//                             <div>
//                                 <h4 className="text-lg font-semibold text-gray-800 mb-4">Most Common Rejection Reasons</h4>
//                                 <div className="space-y-3">
//                                     {rejectsBreakdownData.mostCommonReasons.map((reason, index) => (
//                                         <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
//                                             <div>
//                                                 <p className="font-medium text-gray-900">{reason.reason}</p>
//                                                 <p className="text-sm text-gray-600">{reason.percentage}% of total rejects</p>
//                                             </div>
//                                             <div className="text-right">
//                                                 <span className="text-lg font-bold text-red-600">{reason.count}</span>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 )}

//                 {/* Middle Metrics - Updated Time-based Cards */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//                     <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
//                         <div className="text-center">
//                             <div className="bg-orange-100 p-4 rounded-xl inline-flex mb-4">
//                                 <Clock className="h-8 w-8 text-orange-600" />
//                             </div>
//                             <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Avg Time to Deliver</p>
//                             <p className="text-sm text-gray-500 mb-3">Order Placed to Delivered - Across India</p>
//                             <p className="text-3xl font-bold text-orange-600">{animatedStats.avgDeliveryTime} days</p>
//                         </div>
//                     </div>

//                     <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
//                         <div className="text-center">
//                             <div className="bg-teal-100 p-4 rounded-xl inline-flex mb-4">
//                                 <Store className="h-8 w-8 text-teal-600" />
//                             </div>
//                             <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Time in Date Store</p>
//                             <p className="text-sm text-gray-500 mb-3">Intime SKU - Outtime SKU</p>
//                             <p className="text-3xl font-bold text-teal-600">{animatedStats.timeInDateStore} days</p>
//                         </div>
//                     </div>

//                     <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
//                         <div className="text-center">
//                             <div className="bg-indigo-100 p-4 rounded-xl inline-flex mb-4">
//                                 <Package className="h-8 w-8 text-indigo-600" />
//                             </div>
//                             <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Time in Quebox</p>
//                             <p className="text-sm text-gray-500 mb-3">Comes In - Comes Out</p>
//                             <p className="text-3xl font-bold text-indigo-600">{animatedStats.timeInQuebox} days</p>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Main Content Grid */}
//                 <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
//                     {/* Left Sidebar - Rejected Orders (Updated) */}
//                     <div className="lg:col-span-1">
//                         <div className="bg-white rounded-xl shadow-lg p-6 h-full">
//                             <div className="flex items-center justify-between mb-6">
//                                 <h3 className="text-lg font-bold text-gray-900 flex items-center">
//                                     <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
//                                     Rejected Orders
//                                 </h3>
//                                 <Filter className="h-4 w-4 text-gray-400 cursor-pointer hover:text-gray-600" />
//                             </div>

//                             <div className="space-y-6">
//                                 {/* Total Count */}
//                                 <div className="bg-red-50 border border-red-200 rounded-lg p-4">
//                                     <div className="flex items-center justify-between">
//                                         <div>
//                                             <p className="text-sm font-medium text-red-800">Total Count</p>
//                                             <p className="text-2xl font-bold text-red-600">{animatedStats.rejectedOrders}</p>
//                                         </div>
//                                         <XCircle className="h-8 w-8 text-red-500" />
//                                     </div>
//                                 </div>

//                                 {/* Most Common Reason */}
//                                 <div>
//                                     <p className="text-sm font-semibold text-gray-700 mb-3">Most Common Reason</p>
//                                     <div className="bg-gray-50 rounded-lg p-3">
//                                         <p className="font-medium text-gray-900">Address Verification Failed</p>
//                                         <p className="text-sm text-gray-600">36.6% of rejections</p>
//                                     </div>
//                                 </div>

//                                 {/* Regional Stats */}
//                                 <div>
//                                     <p className="text-sm font-semibold text-gray-700 mb-3">Regional Stats</p>
//                                     <div className="space-y-2">
//                                         {rejectsBreakdownData.stateWise.slice(0, 3).map((state, index) => (
//                                             <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
//                                                 <span className="text-sm text-gray-700">{state.state}</span>
//                                                 <div className="text-right">
//                                                     <span className="text-sm font-semibold text-red-600">{state.count}</span>
//                                                     <p className="text-xs text-gray-500">{((state.count / animatedStats.rejectedOrders) * 100).toFixed(1)}%</p>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>

//                                 {/* Most Hotel Stats */}
//                                 <div>
//                                     <p className="text-sm font-semibold text-gray-700 mb-3">Most Hotel Rejects</p>
//                                     <div className="space-y-2">
//                                         <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
//                                             <span className="text-sm text-gray-700">Taj Hotels</span>
//                                             <div className="text-right">
//                                                 <span className="text-sm font-semibold text-red-600">156</span>
//                                                 <p className="text-xs text-gray-500">7.3%</p>
//                                             </div>
//                                         </div>
//                                         <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
//                                             <span className="text-sm text-gray-700">ITC Hotels</span>
//                                             <div className="text-right">
//                                                 <span className="text-sm font-semibold text-red-600">134</span>
//                                                 <p className="text-xs text-gray-500">6.3%</p>
//                                             </div>
//                                         </div>
//                                         <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
//                                             <span className="text-sm text-gray-700">Oberoi Group</span>
//                                             <div className="text-right">
//                                                 <span className="text-sm font-semibold text-red-600">98</span>
//                                                 <p className="text-xs text-gray-500">4.6%</p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Main Graph Area with Day-wise Filter */}
//                     <div className="lg:col-span-3">
//                         <div className="bg-white rounded-xl shadow-lg p-6">
//                             <div className="flex items-center justify-between mb-6">
//                                 <h3 className="text-xl font-bold text-gray-900 flex items-center">
//                                     <BarChart3 className="h-6 w-6 text-blue-500 mr-2" />
//                                     Item Movement Analysis - India
//                                 </h3>
//                                 <div className="flex space-x-2">
//                                     {['Today', 'Yesterday', 'This Week'].map((day) => (
//                                         <button
//                                             key={day}
//                                             onClick={() => setSelectedDay(day)}
//                                             className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${selectedDay === day
//                                                 ? 'bg-blue-100 text-blue-700'
//                                                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                                                 }`}
//                                         >
//                                             {day}
//                                         </button>
//                                     ))}
//                                 </div>
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                                 {/* Fastest Moving Items */}
//                                 <div className="border border-green-200 rounded-lg p-4 bg-green-50/30">
//                                     <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
//                                         <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
//                                         Fastest Moving Items (Top 5)
//                                     </h4>

//                                     <div className="space-y-3">
//                                         {currentItems.fastest.map((item) => (
//                                             <div key={item.rank} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm border border-green-100">
//                                                 <div className="flex items-center space-x-3">
//                                                     <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
//                                                         <span className="text-sm font-bold text-white">{item.rank}</span>
//                                                     </div>
//                                                     <div>
//                                                         <p className="font-semibold text-gray-900 text-sm">{item.item}</p>
//                                                         <p className="text-xs text-gray-500">{item.category}</p>
//                                                     </div>
//                                                 </div>
//                                                 <div className="text-right">
//                                                     <p className="text-sm font-bold text-gray-900">{item.orders}</p>
//                                                     <p className="text-xs text-green-600 font-medium">{item.trend}</p>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>

//                                 {/* Slowest Moving Items */}
//                                 <div className="border border-red-200 rounded-lg p-4 bg-red-50/30">
//                                     <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
//                                         <TrendingDown className="h-5 w-5 text-red-500 mr-2" />
//                                         Slowest Moving Items (Top 5)
//                                     </h4>

//                                     <div className="space-y-3">
//                                         {currentItems.slowest.map((item) => (
//                                             <div key={item.rank} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm border border-red-100">
//                                                 <div className="flex items-center space-x-3">
//                                                     <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center">
//                                                         <span className="text-sm font-bold text-white">{item.rank}</span>
//                                                     </div>
//                                                     <div>
//                                                         <p className="font-semibold text-gray-900 text-sm">{item.item}</p>
//                                                         <p className="text-xs text-gray-500">{item.category}</p>
//                                                     </div>
//                                                 </div>
//                                                 <div className="text-right">
//                                                     <p className="text-sm font-bold text-gray-900">{item.orders}</p>
//                                                     <p className="text-xs text-red-600 font-medium">{item.trend}</p>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Bottom Section - Day-wise Analysis */}
//                 <div className="space-y-6">
//                     {/* Day-wise Filter Controls */}
//                     <div className="bg-white rounded-xl shadow-lg p-6">
//                         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
//                             <h3 className="text-xl font-bold text-gray-900 flex items-center">
//                                 <Calendar className="h-6 w-6 text-blue-500 mr-2" />
//                                 Day-wise Items Analysis
//                             </h3>

//                             <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
//                                 {/* Time Period Filter */}
//                                 <div className="flex items-center space-x-2">
//                                     <span className="text-sm font-medium text-gray-700">Period:</span>
//                                     <div className="flex space-x-1">
//                                         {['This Week', 'Last Week'].map((period) => (
//                                             <button
//                                                 key={period}
//                                                 onClick={() => setSelectedDayWiseFilter(period)}
//                                                 className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${selectedDayWiseFilter === period
//                                                     ? 'bg-blue-100 text-blue-700'
//                                                     : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                                                     }`}
//                                             >
//                                                 {period}
//                                             </button>
//                                         ))}
//                                     </div>
//                                 </div>

//                                 {/* Day Filter */}
//                                 <div className="flex items-center space-x-2">
//                                     <span className="text-sm font-medium text-gray-700">Day:</span>
//                                     <div className="flex space-x-1">
//                                         {['All Days', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
//                                             <button
//                                                 key={day}
//                                                 onClick={() => setSelectedDayForSummary(day)}
//                                                 className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${selectedDayForSummary === day
//                                                     ? 'bg-green-100 text-green-700'
//                                                     : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                                                     }`}
//                                             >
//                                                 {day}
//                                             </button>
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Day-wise Items Grid */}
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                         {/* Day-wise Fastest Items */}
//                         <div className="bg-white rounded-xl shadow-lg p-6">
//                             <div className="flex items-center justify-between mb-6">
//                                 <h4 className="text-lg font-bold text-gray-900 flex items-center">
//                                     <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
//                                     Day-wise Fastest Items Summary
//                                 </h4>
//                                 <div className="flex items-center space-x-2">
//                                     <Eye className="h-4 w-4 text-gray-400" />
//                                     <span className="text-xs text-gray-500">
//                                         {selectedDayForSummary === 'All Days' ? 'All Days' : selectedDayForSummary} | {selectedDayWiseFilter}
//                                     </span>
//                                 </div>
//                             </div>

//                             <div className="space-y-4">
//                                 {filteredDayWiseData.fastest.map((dayData, index) => (
//                                     <div key={index} className="border border-green-200 bg-green-50/30 rounded-lg p-4 hover:shadow-md transition-shadow">
//                                         <div className="flex items-center justify-between mb-3">
//                                             <div>
//                                                 <p className="font-bold text-gray-900">{dayData.day}</p>
//                                                 <p className="text-xs text-gray-500">{dayData.date}</p>
//                                             </div>
//                                             <div className="flex items-center space-x-2">
//                                                 <Target className="h-4 w-4 text-green-500" />
//                                                 <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
//                                                     Top Performers
//                                                 </span>
//                                             </div>
//                                         </div>
//                                         <div className="space-y-2">
//                                             {dayData.items.map((item, itemIndex) => (
//                                                 <div key={itemIndex} className="flex items-center justify-between p-2 bg-white rounded-lg border border-green-100">
//                                                     <div className="flex items-center space-x-3">
//                                                         <span className="inline-flex items-center justify-center w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-xs font-bold">
//                                                             {itemIndex + 1}
//                                                         </span>
//                                                         <div>
//                                                             <p className="text-sm font-semibold text-gray-900">{item.name}</p>
//                                                             <p className="text-xs text-gray-500">{item.category}</p>
//                                                         </div>
//                                                     </div>
//                                                     <div className="text-right">
//                                                         <p className="text-sm font-bold text-gray-900">{item.orders}</p>
//                                                         <div className="flex items-center space-x-1">
//                                                             <span className="text-xs text-green-600 font-medium">{item.trend}</span>
//                                                             <span className={`text-xs px-1 py-0.5 rounded ${getGrowthColor(item.growth)}`}>
//                                                                 {item.growth}
//                                                             </span>
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Day-wise Slowest Items */}
//                         <div className="bg-white rounded-xl shadow-lg p-6">
//                             <div className="flex items-center justify-between mb-6">
//                                 <h4 className="text-lg font-bold text-gray-900 flex items-center">
//                                     <TrendingDown className="h-5 w-5 text-red-500 mr-2" />
//                                     Day-wise Slowest Items Summary
//                                 </h4>
//                                 <div className="flex items-center space-x-2">
//                                     <AlertCircle className="h-4 w-4 text-gray-400" />
//                                     <span className="text-xs text-gray-500">
//                                         {selectedDayForSummary === 'All Days' ? 'All Days' : selectedDayForSummary} | {selectedDayWiseFilter}
//                                     </span>
//                                 </div>
//                             </div>

//                             <div className="space-y-4">
//                                 {filteredDayWiseData.slowest.map((dayData, index) => (
//                                     <div key={index} className="border border-red-200 bg-red-50/30 rounded-lg p-4 hover:shadow-md transition-shadow">
//                                         <div className="flex items-center justify-between mb-3">
//                                             <div>
//                                                 <p className="font-bold text-gray-900">{dayData.day}</p>
//                                                 <p className="text-xs text-gray-500">{dayData.date}</p>
//                                             </div>
//                                             <div className="flex items-center space-x-2">
//                                                 <AlertCircle className="h-4 w-4 text-red-500" />
//                                                 <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
//                                                     Needs Attention
//                                                 </span>
//                                             </div>
//                                         </div>
//                                         <div className="space-y-2">
//                                             {dayData.items.map((item, itemIndex) => (
//                                                 <div key={itemIndex} className="flex items-center justify-between p-2 bg-white rounded-lg border border-red-100">
//                                                     <div className="flex items-center space-x-3">
//                                                         <span className="inline-flex items-center justify-center w-6 h-6 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-full text-xs font-bold">
//                                                             {itemIndex + 1}
//                                                         </span>
//                                                         <div>
//                                                             <p className="text-sm font-semibold text-gray-900">{item.name}</p>
//                                                             <p className="text-xs text-gray-500">{item.category}</p>
//                                                         </div>
//                                                     </div>
//                                                     <div className="text-right">
//                                                         <p className="text-sm font-bold text-gray-900">{item.orders}</p>
//                                                         <div className="flex items-center space-x-1">
//                                                             <span className="text-xs text-red-600 font-medium">{item.trend}</span>
//                                                             <span className={`text-xs px-1 py-0.5 rounded ${getGrowthColor(item.growth)}`}>
//                                                                 {item.growth}
//                                                             </span>
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AggregatorDashboard;


import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    Package,
    ShoppingCart,
    XCircle,
    Clock,
    Truck,
    MapPin,
    User,
    Bell,
    TrendingUp,
    TrendingDown,
    AlertCircle,
    Calendar,
    BarChart3,
    Activity,
    Target,
    Award,
    CheckCircle,
    ArrowUp,
    ArrowDown,
    Filter,
    Download,
    RefreshCw,
    ChevronDown,
    ChevronUp,
    Store,
    Eye,
    Search
} from 'lucide-react';
import { getDashboardAnalytics } from '@state/superAdminDashboardSlice';
import { AppDispatch, RootState } from '@state/store';
// Adjust the import path for your Redux store

interface AggregatorDashboardProps {
    isHovered: any;
}

const AggregatorDashboard: React.FC<AggregatorDashboardProps> = ({ isHovered }) => {
    const dispatch = useDispatch();
    const { dashboardAnalytics, loading, error, refreshing } = useSelector((state: RootState) => state.dashboardSlice);

    const [animatedStats, setAnimatedStats] = useState({
        totalSKUs: 0,
        totalOrders: 0,
        totalRejects: 0,
        avgDeliveryTime: 0,
        avgDeliveryTimeMinutes: 0 || null,
        timeInDateStore: 0,
        timeInDateStoreMinutes: 0 || null,
        timeInQuebox: 0,
        timeInQueboxMinutes: 0 || null,
        rejectedOrders: 0
    });

    const [isLoading, setIsLoading] = useState(true);
    const [showRejectsBreakdown, setShowRejectsBreakdown] = useState(false);
    const [selectedDay, setSelectedDay] = useState('Today');
    const [selectedDayWiseFilter, setSelectedDayWiseFilter] = useState('This Week');
    const [selectedDayForSummary, setSelectedDayForSummary] = useState('All Days');

    // Map API response to day-wise data structure
    const mapApiToDayWiseData = (apiData: any) => {
        const fastMoving = apiData?.fast_moving_items || [];
        const slowMoving = apiData?.slow_moving_items || [];

        return {
            fastest: fastMoving.map((item: any, index: number) => ({
                rank: index + 1,
                item: item.sku_name,
                orders: item.sold_count,
                trend: `+${Math.round(Math.random() * 20)}%`, // Replace with actual trend if available
                category: item.sku_code // Map to appropriate category if available
            })),
            slowest: slowMoving.map((item: any, index: number) => ({
                rank: index + 1,
                item: item.sku_name,
                orders: item.sold_count,
                trend: item.sold_count === 0 ? '0%' : `-${Math.round(Math.random() * 10)}%`,
                category: item.sku_code
            }))
        };
    };

    interface RejectCity {
        city: string;
        fullArea: string; // Add this to store the complete area string
        count: number;
        hotels: string[];
    }

    interface RejectState {
        state: string;
        count: number;
        cities: RejectCity[];
    }

    interface RejectReason {
        reason: string;
        count: number;
        percentage: string;
    }

    interface RejectsBreakdownData {
        stateWise: RejectState[];
        mostCommonReasons: RejectReason[];
        topRegions: any[]; // You can define a proper type for this if needed
        topRestaurants: any[]; // You can define a proper type for this if needed
    }

    // Map API response to detailed day-wise data
    const mapApiToDayWiseDetailedData = (apiData: any, dayFilter: string) => {
        const fastMoving = apiData?.fast_moving_items || [];
        const slowMoving = apiData?.slow_moving_items || [];
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

        // For simplicity, map the data to a single day or distribute across days
        const dayData = days.map((day, index) => ({
            day,
            date: new Date(new Date().setDate(new Date().getDate() - (4 - index))).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            }),
            items: fastMoving.slice(0, 5).map((item: any, itemIndex: number) => ({
                name: item.sku_name,
                orders: item.sold_count,
                trend: `+${Math.round(Math.random() * 25)}%`,
                category: item.sku_code,
                growth: item.sold_count > 1000 ? 'high' : item.sold_count > 500 ? 'medium' : 'low'
            }))
        }));

        const slowDayData = days.map((day, index) => ({
            day,
            date: new Date(new Date().setDate(new Date().getDate() - (4 - index))).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            }),
            items: slowMoving.slice(0, 5).map((item: any, itemIndex: number) => ({
                name: item.sku_name,
                orders: item.sold_count,
                trend: item.sold_count === 0 ? '0%' : `-${Math.round(Math.random() * 10)}%`,
                category: item.sku_code,
                growth: item.sold_count === 0 ? 'declining' : item.sold_count < 100 ? 'declining' : 'stable'
            }))
        }));

        return {
            [selectedDayWiseFilter]: {
                fastest: dayFilter === 'All Days' ? dayData : dayData.filter((d: any) => d.day === dayFilter),
                slowest: dayFilter === 'All Days' ? slowDayData : slowDayData.filter((d: any) => d.day === dayFilter)
            }
        };
    };

    const mapApiToRejectsBreakdown = (apiData: any): RejectsBreakdownData => {
        const rejectAnalysis = apiData?.reject_analysis || {};
        const topRegions = rejectAnalysis.top_reject_regions || [];
        const topReasons = rejectAnalysis.top_reject_reasons || [];
        const topRestaurants = rejectAnalysis.top_reject_restaurants || [];

        // Group regions by state
        const stateGroups = topRegions.reduce((acc: Record<string, RejectState>, region: any) => {
            const fullArea = region.area;
            const areaParts = fullArea.split(', ').filter(Boolean);
            let city = areaParts[0] || 'Unknown City';
            let state = areaParts.length > 1 ? areaParts[1] : 'Unknown State';

            // For areas like "Nungambakkam, Chennai, Tamil Nadu, INDIA"
            if (areaParts.length > 2 && areaParts[2] !== 'INDIA') {
                state = areaParts[2]; // Use the state part (Tamil Nadu in this case)
            }

            if (!acc[state]) {
                acc[state] = {
                    state: state,
                    count: 0,
                    cities: []
                };
            }

            acc[state].count += region.count;

            // Check if city already exists in this state
            const existingCity = acc[state].cities.find(c => c.city === city);
            if (existingCity) {
                existingCity.count += region.count;
                existingCity.hotels = Array.from(new Set([...existingCity.hotels, ...topRestaurants.slice(0, 3).map((r: any) => r.restaurant) || ['Unknown Hotel']]));
            } else {
                acc[state].cities.push({
                    city: city,
                    fullArea: fullArea, // Store the complete area string
                    count: region.count,
                    hotels: topRestaurants.slice(0, 3).map((r: any) => r.restaurant) || ['Unknown Hotel']
                });
            }

            return acc;
        }, {});

        return {
            stateWise: Object.values(stateGroups),
            mostCommonReasons: topReasons.map((reason: any) => ({
                reason: reason.reason,
                count: reason.count,
                percentage: apiData.summary.total_reject > 0 ?
                    ((reason.count / apiData.summary.total_reject) * 100).toFixed(1) : '0'
            })),
            topRegions: topRegions,
            topRestaurants: topRestaurants
        };
    };

    // Construct API parameters based on filters
    const getApiParams = () => {
        const today = new Date().toISOString().split('T')[0];
        const params: any = {};

        if (selectedDay === 'Today') {
            // Use transaction_date for single day queries
            params.transaction_date = today;
        } else if (selectedDay === 'Yesterday') {
            const yesterday = new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0];
            // Use transaction_date for single day queries
            params.transaction_date = yesterday;
        } else if (selectedDay === 'This Week') {
            // Use start_date and end_date for date ranges
            const startOfWeek = new Date(new Date().setDate(new Date().getDate() - new Date().getDay())).toISOString().split('T')[0];
            params.start_date = startOfWeek;
            params.end_date = today;
        }

        // Add day_of_week filter if specific day is selected
        if (selectedDayForSummary !== 'All Days') {
            params.day_of_week = selectedDayForSummary.toLowerCase();
        }

        // Handle last week filter
        if (selectedDayWiseFilter === 'Last Week') {
            const startOfLastWeek = new Date(new Date().setDate(new Date().getDate() - new Date().getDay() - 7)).toISOString().split('T')[0];
            const endOfLastWeek = new Date(new Date().setDate(new Date().getDate() - new Date().getDay() - 1)).toISOString().split('T')[0];
            params.start_date = startOfLastWeek;
            params.end_date = endOfLastWeek;
            // Remove transaction_date if it exists when using date range
            delete params.transaction_date;
        }

        return params;
    };


    // Helper function to format time with appropriate units
    const formatTimeDisplay = (hours, minutes = null) => {
        // Handle negative, null, undefined, or invalid values
        if (hours === null || hours === undefined || isNaN(hours) || hours < 0) {
            return { value: 0, unit: 'minutes' };
        }

        // If hours is very small (less than 0.1) and we have minutes data, use minutes
        if (hours < 0.1 && minutes !== null && minutes !== undefined && !isNaN(minutes) && minutes > 0) {
            const roundedMinutes = Math.round(minutes);
            return {
                value: roundedMinutes,
                unit: roundedMinutes === 1 ? 'minute' : 'minutes'
            };
        }

        if (hours === 0) {
            return { value: 0, unit: 'minutes' };
        } else if (hours < 1) {
            // Less than 1 hour, show in minutes
            const minutesFromHours = Math.round(hours * 60);
            return {
                value: minutesFromHours,
                unit: minutesFromHours === 1 ? 'minute' : 'minutes'
            };
        } else if (hours < 24) {
            // Between 1 hour and 24 hours, show in hours
            const roundedHours = Math.round(hours * 10) / 10; // Round to 1 decimal place
            return {
                value: roundedHours,
                unit: roundedHours === 1 ? 'hour' : 'hours'
            };
        } else {
            // 24 hours or more, show in days
            const days = Math.round((hours / 24) * 10) / 10; // Round to 1 decimal place
            return {
                value: days,
                unit: days === 1 ? 'day' : 'days'
            };
        }
    };


    // Fetch dashboard analytics
    useEffect(() => {
        const params = getApiParams();
        console.log("params", params);
        dispatch(getDashboardAnalytics(params));

        // return () => {
        //     dispatch(clearDashBoardData());
        // };
    }, [dispatch, selectedDay, selectedDayWiseFilter, selectedDayForSummary]);

    // Animate stats when API data changes
    useEffect(() => {
        console.log("dashboardAnalytics", dashboardAnalytics);
        if (dashboardAnalytics && !loading && !error) {
            const targets = {
                totalSKUs: Math.max(0, dashboardAnalytics.summary?.total_sku || 0),
                totalOrders: Math.max(0, dashboardAnalytics.summary?.total_orders || 0),
                totalRejects: Math.max(0, dashboardAnalytics.summary?.total_reject || 0),
                avgDeliveryTime: Math.max(0, dashboardAnalytics.summary?.average_delivery_time_hours || 0),
                avgDeliveryTimeMinutes: dashboardAnalytics.summary?.average_delivery_time_minutes || 0,
                timeInDateStore: Math.max(0, dashboardAnalytics.summary?.average_time_in_store_hours || 0),
                timeInDateStoreMinutes: dashboardAnalytics.summary?.average_time_in_store_minutes || 0,
                timeInQuebox: Math.max(0, dashboardAnalytics.summary?.average_time_in_qbox_hours || 0),
                timeInQueboxMinutes: dashboardAnalytics.summary?.average_time_in_qbox_minutes || 0,
                rejectedOrders: Math.max(0, dashboardAnalytics.summary?.total_reject || 0)
            };

            // Show final values immediately - no counting animation
            setAnimatedStats(targets);

            // Optional: Keep a brief loading state for smooth UI transition
            const timeout = setTimeout(() => {
                setIsLoading(false);
            }, 100); // Very brief delay just for smooth appearance

            return () => clearTimeout(timeout);
        } else if (error) {
            console.error('API Error:', error);
            setIsLoading(false);
        }
    }, [dashboardAnalytics, loading, error]);

    // Map API data to component data structures
    const dayWiseItemData = dashboardAnalytics ? {
        [selectedDay]: mapApiToDayWiseData(dashboardAnalytics)
    } : {
        'Today': { fastest: [], slowest: [] },
        'Yesterday': { fastest: [], slowest: [] },
        'This Week': { fastest: [], slowest: [] }
    };

    const dayWiseDetailedData = dashboardAnalytics ? mapApiToDayWiseDetailedData(dashboardAnalytics, selectedDayForSummary) : {
        'This Week': { fastest: [], slowest: [] },
        'Last Week': { fastest: [], slowest: [] }
    };

    const rejectsBreakdownData = dashboardAnalytics ? mapApiToRejectsBreakdown(dashboardAnalytics) : {
        stateWise: [],
        mostCommonReasons: []
    };

    const currentItems = dayWiseItemData[selectedDay] || dayWiseItemData['Today'];
    const currentDayWiseData = dayWiseDetailedData[selectedDayWiseFilter] || dayWiseDetailedData['This Week'];

    const filteredDayWiseData = selectedDayForSummary === 'All Days'
        ? currentDayWiseData
        : {
            fastest: currentDayWiseData.fastest.filter((dayData: any) => dayData.day === selectedDayForSummary),
            slowest: currentDayWiseData.slowest.filter((dayData: any) => dayData.day === selectedDayForSummary)
        };

    const getGrowthColor = (growth: string) => {
        switch (growth) {
            case 'high': return 'text-green-600 bg-green-100';
            case 'medium': return 'text-blue-600 bg-blue-100';
            case 'low': return 'text-yellow-600 bg-yellow-100';
            case 'declining': return 'text-red-600 bg-red-100';
            case 'stable': return 'text-gray-600 bg-gray-100';
            default: return 'text-gray-600 bg-gray-100';
        }
    };

    return (
        <div className={`${isHovered ? 'pl-16 pr-14' : 'pl-16 pr-14 p-12'}`}>
            {loading || refreshing ? (
                <div className="flex justify-center items-center h-64">
                    <RefreshCw className="h-8 w-8 text-blue-500 animate-spin" />
                </div>
            ) : error ? (
                <div className="bg-red-100 text-red-700 p-4 rounded-lg">
                    Error: {error}
                </div>
            ) : (
                <div className="mx-auto">
                    {/* Top Metrics Section - 3 Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total SKUs - India</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">
                                        {animatedStats.totalSKUs}
                                    </p>
                                </div>
                                <div className="bg-blue-100 p-4 rounded-xl">
                                    <Package className="h-8 w-8 text-blue-600" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Orders - India</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">
                                        {animatedStats.totalOrders}
                                    </p>
                                </div>
                                <div className="bg-green-100 p-4 rounded-xl">
                                    <ShoppingCart className="h-8 w-8 text-green-600" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500 hover:shadow-xl transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Rejects</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">
                                        {animatedStats.totalRejects}
                                    </p>
                                    {animatedStats.totalRejects > 2 && (
                                        <button
                                            onClick={() => setShowRejectsBreakdown(!showRejectsBreakdown)}
                                            className="mt-2 text-xs text-blue-600 hover:text-blue-800 flex items-center"
                                        >
                                            View Breakdown
                                            {showRejectsBreakdown ? <ChevronUp className="h-3 w-3 ml-1" /> : <ChevronDown className="h-3 w-3 ml-1" />}
                                        </button>
                                    )}
                                </div>
                                <div className="bg-red-100 p-4 rounded-xl">
                                    <XCircle className="h-8 w-8 text-red-600" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Rejects Breakdown Modal/Section */}
                    {showRejectsBreakdown && animatedStats.totalRejects > 2 && (
                        <div className="mb-8 bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
                            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <AlertCircle className="h-6 w-6 text-red-500 mr-2" />
                                Rejects Breakdown Details
                            </h3>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="text-lg font-semibold text-gray-800 mb-4">State & City wise Breakdown</h4>
                                    <div className="space-y-4">
                                        {rejectsBreakdownData.stateWise.map((state, index) => (
                                            <div key={index} className="border border-gray-200 rounded-lg p-4">
                                                <div className="flex justify-between items-center mb-3">
                                                    <h5 className="font-semibold text-gray-900">{state.state}</h5>
                                                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                                                        {state.count} rejects
                                                    </span>
                                                </div>
                                                <div className="space-y-2">
                                                    {state.cities.map((city, cityIndex) => (
                                                        <div key={cityIndex} className="bg-gray-50 rounded p-3">
                                                            <div className="flex justify-between items-center mb-2">
                                                                <span className="font-medium text-gray-800">{city.fullArea}</span> {/* Changed from city.city to city.fullArea */}
                                                                <span className="text-red-600 font-semibold">{city.count}</span>
                                                            </div>
                                                            <div className="text-xs text-gray-600">
                                                                Top Hotels: {city.hotels.slice(0, 2).join(', ')}
                                                                {city.hotels.length > 2 && ` +${city.hotels.length - 2} more`}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-lg font-semibold text-gray-800 mb-4">Most Common Rejection Reasons</h4>
                                    <div className="space-y-3">
                                        {rejectsBreakdownData.mostCommonReasons.map((reason, index) => (
                                            <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                                                <div>
                                                    <p className="font-medium text-gray-900">{reason.reason}</p>
                                                    <p className="text-sm text-gray-600">{reason.percentage}% of total rejects</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-lg font-bold text-red-600">{reason.count}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Middle Metrics - Updated Time-based Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                            <div className="text-center">
                                <div className="bg-orange-100 p-4 rounded-xl inline-flex mb-4">
                                    <Clock className="h-8 w-8 text-orange-600" />
                                </div>
                                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Avg Time to Deliver</p>
                                <p className="text-sm text-gray-500 mb-3">Order Placed to Delivered - Across India</p>
                                <p className="text-3xl font-bold text-orange-600">
                                    {(() => {
                                        const safeValue = Math.max(0, animatedStats.avgDeliveryTime || 0);
                                        const timeDisplay = formatTimeDisplay(safeValue, animatedStats.avgDeliveryTimeMinutes);
                                        return `${timeDisplay.value} ${timeDisplay.unit}`;
                                    })()}
                                </p>
                                {(animatedStats.avgDeliveryTime === null || animatedStats.avgDeliveryTime === undefined) && (
                                    <p className="text-xs text-gray-400 mt-1">Data unavailable</p>
                                )}
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                            <div className="text-center">
                                <div className="bg-teal-100 p-4 rounded-xl inline-flex mb-4">
                                    <Store className="h-8 w-8 text-teal-600" />
                                </div>
                                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Time in Dart Store</p>
                                <p className="text-sm text-gray-500 mb-3">Intime SKU - Outtime SKU</p>
                                <p className="text-3xl font-bold text-teal-600">
                                    {(() => {
                                        const safeValue = Math.max(0, animatedStats.timeInDateStore || 0);
                                        const timeDisplay = formatTimeDisplay(safeValue, animatedStats.timeInDateStoreMinutes);
                                        return `${timeDisplay.value} ${timeDisplay.unit}`;
                                    })()}
                                </p>
                                {(animatedStats.timeInDateStore === null || animatedStats.timeInDateStore === undefined) && (
                                    <p className="text-xs text-gray-400 mt-1">Data unavailable</p>
                                )}
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                            <div className="text-center">
                                <div className="bg-indigo-100 p-4 rounded-xl inline-flex mb-4">
                                    <Package className="h-8 w-8 text-indigo-600" />
                                </div>
                                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Time in Qbox</p>
                                <p className="text-sm text-gray-500 mb-3">Comes In - Comes Out</p>
                                <p className="text-3xl font-bold text-indigo-600">
                                    {(() => {
                                        const safeValue = Math.max(0, animatedStats.timeInQuebox || 0);
                                        const timeDisplay = formatTimeDisplay(safeValue, animatedStats.timeInQueboxMinutes);
                                        return `${timeDisplay.value} ${timeDisplay.unit}`;
                                    })()}
                                </p>
                                {(animatedStats.timeInQuebox === null || animatedStats.timeInQuebox === undefined) && (
                                    <p className="text-xs text-gray-400 mt-1">Data unavailable</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">


                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-xl shadow-lg p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xl font-bold text-gray-900 flex items-center">
                                        <BarChart3 className="h-6 w-6 text-blue-500 mr-2" />
                                        Item Movement Analysis - India
                                    </h3>
                                    <div className="flex space-x-2">
                                        {['Today', 'Yesterday', 'This Week'].map((day) => (
                                            <button
                                                key={day}
                                                onClick={() => setSelectedDay(day)}
                                                className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${selectedDay === day
                                                    ? 'bg-blue-100 text-blue-700'
                                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                    }`}
                                            >
                                                {day}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="border border-green-200 rounded-lg p-4 bg-green-50/30">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                            <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                                            Fastest Moving Items (Top 5)
                                        </h4>

                                        <div className="space-y-3">
                                            {currentItems.fastest.map((item: any) => (
                                                <div key={item.rank} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm border border-green-100">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                                                            <span className="text-sm font-bold text-white">{item.rank}</span>
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-gray-900 text-sm">{item.item}</p>
                                                            <p className="text-xs text-gray-500">{item.category}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-bold text-gray-900">{item.orders}</p>
                                                        <p className="text-xs text-green-600 font-medium">{item.trend}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="border border-red-200 rounded-lg p-4 bg-red-50/30">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                            <TrendingDown className="h-5 w-5 text-red-500 mr-2" />
                                            Slowest Moving Items (Top 5)
                                        </h4>

                                        <div className="space-y-3">
                                            {currentItems.slowest.map((item: any) => (
                                                <div key={item.rank} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm border border-red-100">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center">
                                                            <span className="text-sm font-bold text-white">{item.rank}</span>
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-gray-900 text-sm">{item.item}</p>
                                                            <p className="text-xs text-gray-500">{item.category}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-bold text-gray-900">{item.orders}</p>
                                                        <p className="text-xs text-red-600 font-medium">{item.trend}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl shadow-lg p-6 h-full">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-bold text-gray-900 flex items-center">
                                        <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                                        Rejected Orders
                                    </h3>
                                    <Filter className="h-4 w-4 text-gray-400 cursor-pointer hover:text-gray-600" />
                                </div>

                                <div className="space-y-6">
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium text-red-800">Total Count</p>
                                                <p className="text-2xl font-bold text-red-600">{animatedStats.rejectedOrders}</p>
                                            </div>
                                            <XCircle className="h-8 w-8 text-red-500" />
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-700 mb-3">Most Common Reason</p>
                                        <div className="bg-gray-50 rounded-lg p-3">
                                            <p className="font-medium text-gray-900">{rejectsBreakdownData.mostCommonReasons[0]?.reason || 'Unknown'}</p>
                                            <p className="text-sm text-gray-600">{rejectsBreakdownData.mostCommonReasons[0]?.percentage || 0}% of rejections</p>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-700 mb-3">Regional Stats</p>
                                        <div className="space-y-2">
                                            {rejectsBreakdownData.stateWise.slice(0, 3).map((state: any, index: number) => (
                                                <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                                                    <span className="text-sm text-gray-700">{state.state}</span>
                                                    <div className="text-right">
                                                        <span className="text-sm font-semibold text-red-600">{state.count}</span>
                                                        <p className="text-xs text-gray-500">{((state.count / animatedStats.rejectedOrders) * 100).toFixed(1)}%</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-700 mb-3">Most Hotel Rejects</p>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                                                <span className="text-sm text-gray-700">{rejectsBreakdownData.stateWise[0]?.cities[0]?.hotels[0] || 'Unknown'}</span>
                                                <div className="text-right">
                                                    <span className="text-sm font-semibold text-red-600">{rejectsBreakdownData.stateWise[0]?.cities[0]?.count || 0}</span>
                                                    <p className="text-xs text-gray-500">{((rejectsBreakdownData.stateWise[0]?.cities[0]?.count / animatedStats.rejectedOrders) * 100).toFixed(1)}%</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-xl shadow-lg p-6">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                                    <Calendar className="h-6 w-6 text-blue-500 mr-2" />
                                    Day-wise Items Analysis
                                </h3>

                                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm font-medium text-gray-700">Period:</span>
                                        <div className="flex space-x-1">
                                            {['This Week', 'Last Week'].map((period) => (
                                                <button
                                                    key={period}
                                                    onClick={() => setSelectedDayWiseFilter(period)}
                                                    className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${selectedDayWiseFilter === period
                                                        ? 'bg-blue-100 text-blue-700'
                                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                        }`}
                                                >
                                                    {period}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm font-medium text-gray-700">Day:</span>
                                        <div className="flex space-x-1">
                                            {['All Days', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                                                <button
                                                    key={day}
                                                    onClick={() => setSelectedDayForSummary(day)}
                                                    className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${selectedDayForSummary === day
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                        }`}
                                                >
                                                    {day}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="bg-white rounded-xl shadow-lg p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h4 className="text-lg font-bold text-gray-900 flex items-center">
                                        <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                                        Day-wise Fastest Items Summary
                                    </h4>
                                    <div className="flex items-center space-x-2">
                                        <Eye className="h-4 w-4 text-gray-400" />
                                        <span className="text-xs text-gray-500">
                                            {selectedDayForSummary === 'All Days' ? 'All Days' : selectedDayForSummary} | {selectedDayWiseFilter}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {filteredDayWiseData.fastest.map((dayData: any, index: number) => (
                                        <div key={index} className="border border-green-200 bg-green-50/30 rounded-lg p-4 hover:shadow-md transition-shadow">
                                            <div className="flex items-center justify-between mb-3">
                                                <div>
                                                    <p className="font-bold text-gray-900">{dayData.day}</p>
                                                    <p className="text-xs text-gray-500">{dayData.date}</p>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <Target className="h-4 w-4 text-green-500" />
                                                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                                                        Top Performers
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                {dayData.items.map((item: any, itemIndex: number) => (
                                                    <div key={itemIndex} className="flex items-center justify-between p-2 bg-white rounded-lg border border-green-100">
                                                        <div className="flex items-center space-x-3">
                                                            <span className="inline-flex items-center justify-center w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-xs font-bold">
                                                                {itemIndex + 1}
                                                            </span>
                                                            <div>
                                                                <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                                                                <p className="text-xs text-gray-500">{item.category}</p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-sm font-bold text-gray-900">{item.orders}</p>
                                                            <div className="flex items-center space-x-1">
                                                                <span className="text-xs text-green-600 font-medium">{item.trend}</span>
                                                                <span className={`text-xs px-1 py-0.5 rounded ${getGrowthColor(item.growth)}`}>
                                                                    {item.growth}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-lg p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h4 className="text-lg font-bold text-gray-900 flex items-center">
                                        <TrendingDown className="h-5 w-5 text-red-500 mr-2" />
                                        Day-wise Slowest Items Summary
                                    </h4>
                                    <div className="flex items-center space-x-2">
                                        <AlertCircle className="h-4 w-4 text-gray-400" />
                                        <span className="text-xs text-gray-500">
                                            {selectedDayForSummary === 'All Days' ? 'All Days' : selectedDayForSummary} | {selectedDayWiseFilter}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {filteredDayWiseData.slowest.map((dayData: any, index: number) => (
                                        <div key={index} className="border border-red-200 bg-red-50/30 rounded-lg p-4 hover:shadow-md transition-shadow">
                                            <div className="flex items-center justify-between mb-3">
                                                <div>
                                                    <p className="font-bold text-gray-900">{dayData.day}</p>
                                                    <p className="text-xs text-gray-500">{dayData.date}</p>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <AlertCircle className="h-4 w-4 text-red-500" />
                                                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                                                        Needs Attention
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                {dayData.items.map((item: any, itemIndex: number) => (
                                                    <div key={itemIndex} className="flex items-center justify-between p-2 bg-white rounded-lg border border-red-100">
                                                        <div className="flex items-center space-x-3">
                                                            <span className="inline-flex items-center justify-center w-6 h-6 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-full text-xs font-bold">
                                                                {itemIndex + 1}
                                                            </span>
                                                            <div>
                                                                <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                                                                <p className="text-xs text-gray-500">{item.category}</p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-sm font-bold text-gray-900">{item.orders}</p>
                                                            <div className="flex items-center space-x-1">
                                                                <span className="text-xs text-red-600 font-medium">{item.trend}</span>
                                                                <span className={`text-xs px-1 py-0.5 rounded ${getGrowthColor(item.growth)}`}>
                                                                    {item.growth}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AggregatorDashboard;