import React, { useState, useEffect } from 'react';
import DatePicker from '@components/DatePicker';
import { FileText, RotateCcw, Search, ShoppingCart, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { getAllQboxEntities } from '@state/qboxEntitySlice';
import { AppDispatch, RootState } from '@state/store';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { getAllRestaurant } from '@state/restaurantSlice';
import { getAllDeliiveryPartner, getPurchaseOrderStatus } from '@state/deliveryPartnerSlice';
import { toast } from 'react-toastify';
import Select from '@components/Select';
import { getPurchaseReport } from '@state/reportSlice';
import ReportCard, { PurchaseReportCard } from '@components/purchase-report-card';
import { EmptyState } from '@view/Loader/Common widgets/empty_state';
import { getFromLocalStorage } from '@utils/storage';
import { getDashboardQboxEntityByauthUser } from '@state/superAdminDashboardSlice';
import { getAllRestaurantFoodSku } from '@state/restaurantFoodSkuSlice';
import { PurchaseReportTable } from '@components/purchase-report-table';
import { DownloadButton } from '@components/download-csv';


interface FilterState {
    aggregator: any;
    location: any;
    restaurant: any;
    sku: any;
    date: string;
    status: any;
}

interface PurchaseReportData {
    total_cost: number;
    food_sku_code: string;
    food_sku_name: string;
    purchase_date: string;
    restaurant_id: number;
    qbox_entity_id: number;
    delivery_partner_id: number;
    latest_workflow_stage: number;
    total_ordered_quantity: number;
    total_accepted_quantity: number;
    latest_workflow_stage_description: string;
    restaurant_name: string;
    delivery_partner_name: string;
}

interface PurchaseReportProps {
    isHovered: any;
}

const PurchaseReport: React.FC<PurchaseReportProps> = ({ isHovered }) => {

    const dispatch = useDispatch<AppDispatch>();
    const { qboxEntityList, qboxEntitySno } = useSelector((state: RootState) => state.qboxEntity);
    const { dashboardQboxEntityByauthUserList } = useSelector((state: RootState) => state.dashboardSlice);
    const { restaurantList, partnerOrderDashboardDetails } = useSelector((state: RootState) => state.restaurant);
    const { deliveryPartnerList, purchaseOrderStatusList } = useSelector((state: RootState) => state.deliveryPartners);
    const { purchaseReportList } = useSelector((state: RootState) => state.reportSlice);
    const { RestaurantFoodList } = useSelector((state: RootState) => state.restaurantFoodSku);
    const [error, setError] = useState<any>({})
    const [stateSno, setStateSno]: any = useState(null);
    const [citySno, setCitySno]: any = useState(null);
    const [areaSno, setAreaSno]: any = useState(null);
    const [roleId, setRoleId]: any = useState(null);
    const [deliveryPartnerSno, setDeliveryPartnerSno]: any = useState(null);
    const [roleName, setRoleName]: any = useState(null);
    const [authUserId, setAuthUserId]: any = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const [showFilters, setShowFilters] = useState(false);
    const [filterKey, setFilterKey] = useState(0); // Key to force re-render of filter components

    console.log(purchaseReportList)

    const [filters, setFilters] = useState<FilterState>({
        aggregator: '',
        location: '',
        restaurant: '',
        sku: '',
        date: new Date().toISOString().split('T')[0], // Initialize with current date
        status: ''
    });

    useEffect(() => {
        const loadUserData = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const storedData = getFromLocalStorage('user');

                if (!storedData) {
                    throw new Error('No user data found');
                }
                const { roleId, loginDetails } = storedData;
                if (!roleId) {
                    throw new Error('Role ID is missing');
                }
                // Set the state values and trigger API call immediately
                if (loginDetails) {
                    setStateSno(loginDetails.stateSno || null);
                    setCitySno(loginDetails.citySno || null);
                    setAreaSno(loginDetails.areaSno || null);
                    setRoleId(loginDetails.roleId || null);
                    setDeliveryPartnerSno(loginDetails.deliveryPartnerSno || null);
                    setRoleName(loginDetails.roleName || null);
                    setAuthUserId(loginDetails.authUserId || null);
                }
                console.log(areaSno)

            } catch (err: any) {
                setError(err.message);
                console.error('Error loading user data:', err);
            } finally {
                setIsLoading(false);
            }
        };
        loadUserData();
    }, []);

    useEffect(() => {
        const fetchInitialReport = () => {
            try {
                // Get user data from localStorage
                const userData = JSON.parse(localStorage.getItem('user') || '{}');

                // Extract and validate qbox entity IDs
                const qboxEntityIds = userData?.loginDetails?.qboxEntityDetails?.map(
                    (entity: { qboxEntitySno: number }) => entity.qboxEntitySno
                );

                // If qboxEntityIds is empty array or undefined, set to null
                const validatedQboxIds = qboxEntityIds?.length ? qboxEntityIds : null;

                // Dispatch with validated data
                dispatch(getPurchaseReport({
                    delivery_partner_ids: null,
                    qbox_entity_ids: validatedQboxIds,
                    restaurant_ids: null,
                    restaurant_sku_ids: null,
                    // purchase_date: new Date().toISOString().split('T')[0]
                    purchase_date: null
                }));

            } catch (error) {
                console.error('Error fetching initial purchase report:', error);
                toast.error('Failed to fetch initial purchase report');
            }
        };

        fetchLocations();
        fetchInitialReport();
    }, [dispatch]); // Added dispatch to dependencies


    useEffect(() => {
        if (deliveryPartnerList.length > 0 && qboxEntityList.length > 0 &&
            restaurantList.length > 0 && purchaseOrderStatusList.length > 0) {
            setFilters((prev: any) => ({
                ...prev,
                aggregator: null,
                sku: null,
                location: null,
                restaurant: null,
                status: null,
                date: new Date().toISOString().split('T')[0]
            }));
            handleSearch();
        }
    }, [deliveryPartnerList, qboxEntityList, restaurantList, purchaseOrderStatusList, RestaurantFoodList]);


    const fetchLocations = async () => {
        try {
            if (roleName === 'Super Admin') {
                dispatch(getAllQboxEntities(qboxEntitySno != '0' ? { qboxEntitySno: qboxEntitySno } : {}));
            } if (roleName === 'Supervisor') {
                await dispatch(getDashboardQboxEntityByauthUser({ authUserId: authUserId }));
            } if (roleName === 'Admin') {
                dispatch(getAllQboxEntities({ areaSno: areaSno }));
            }
            dispatch(getAllRestaurant({}));
            dispatch(getAllDeliiveryPartner({}));
            dispatch(getAllRestaurantFoodSku({}));
        } catch (error) {
            console.error('Error fetching locations:', error);
        }
    };

    const handleSearch = async () => {
        setIsLoading(true);

        try {
            console.log(filters);
            // Build the payload with proper null handling
            const payload = {

                // Always send current date if no date selected
                purchase_date: filters.date || new Date().toISOString().split('T')[0],

                // Handle qbox_entity_ids - null if empty string (All Locations)
                qbox_entity_ids: filters.location && filters.location !== '' ?
                    [parseInt(filters.location)] :
                    (roleName === 'Supervisor' ?
                        dashboardQboxEntityByauthUserList.map(entity => entity.qboxEntitySno) :
                        null),

                // Handle delivery_partner_ids - null if empty string (All Aggregators)
                delivery_partner_ids: filters.aggregator && filters.aggregator !== '' ?
                    [parseInt(filters.aggregator)] :
                    null,

                // Handle restaurant_ids - null if empty string (All Restaurants)
                restaurant_ids: filters.restaurant && filters.restaurant !== '' ?
                    [parseInt(filters.restaurant)] :
                    null,

                restaurant_sku_ids: filters.sku && filters.sku !== '' ?
                    [parseInt(filters.sku)] :
                    null
            };

            // Remove any properties with [null] arrays
            Object.keys(payload).forEach(key => {
                if (Array.isArray(payload[key]) && payload[key].length === 1 && payload[key][0] === null) {
                    payload[key] = null;
                }
            });

            console.log('Search payload:', payload); // Debug log
            await dispatch(getPurchaseReport(payload));

        } catch (error) {
            console.error('Search error:', error);
            toast.error('Failed to fetch orders');
        } finally {
            setIsLoading(false);
        }
    };

    const resetFilters = async () => {
        console.log('Reset filters called'); // Debug log
        const currentDate = new Date().toISOString().split('T')[0];
        const resetFiltersState = {
            aggregator: '',
            location: '',
            restaurant: '',
            sku: '',
            date: '', // Set to current date instead of empty string
            status: ''
        };

        console.log('Setting filters to:', resetFiltersState); // Debug log
        setFilters(resetFiltersState);
        setFilterKey(prev => prev + 1); // Force re-render of filter components

        // Manually trigger search with reset values
        setIsLoading(true);
        try {
            const payload = {
                purchase_date: currentDate,
                qbox_entity_ids: roleName === 'Supervisor'
                    ? dashboardQboxEntityByauthUserList.map(entity => entity.qboxEntitySno)
                    : null,
                delivery_partner_ids: null,
                restaurant_ids: null,
                restaurant_sku_ids: null
            };

            await dispatch(getPurchaseReport(payload));
        } catch (error) {
            console.error('Reset search error:', error);
            toast.error('Failed to fetch orders');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen pb-8">
            <div className="custom-gradient-left h-32" />

            <div className={`-mt-24 ${isHovered ? 'pl-32 pr-14' : 'pl-16 pr-14 '}`}>

                <div className="max-w-8xl mx-auto">


                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                            {/* Left side - Header */}
                            <div className="flex items-center gap-4 rounded-xl">
                                <div className="low-bg-color p-3 rounded-xl">
                                    <ShoppingCart className="w-8 h-8 text-color" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800">Purchase Report</h1>
                                    <p className="text-gray-600">Manage and track your Purchase Reports</p>
                                </div>
                            </div>

                            <div className="flex justify-end space-x-3">
                                {(roleName === 'Super Admin' || roleName === 'Aggregator Admin') && (
                                    <DownloadButton
                                        data={purchaseReportList}
                                        fileName="purchase_report"
                                        buttonText="Export Report"
                                        exportType="excel"
                                        columns={[
                                            {
                                                key: 'purchase_date',
                                                title: 'Purchase Date',
                                                format: (value) => value || 'N/A'
                                            },
                                            {
                                                key: 'partner_purchase_order_id',
                                                title: 'PO ID',
                                                format: (value) => value || 'N/A'
                                            },
                                            {
                                                key: 'restaurant_name',
                                                title: 'Restaurant',
                                                format: (value) => value || 'N/A'
                                            },
                                            {
                                                key: 'qbox_entity_name',
                                                title: 'Location',
                                                format: (value) => value || 'N/A'
                                            },
                                            {
                                                key: 'food_sku_description',
                                                title: 'Food Item',
                                                format: (value) => value || 'N/A'
                                            },
                                            {
                                                key: 'total_ordered_quantity',
                                                title: 'Ordered Qty',
                                                format: (value) => Number(value) || 0
                                            },
                                            {
                                                key: 'total_accepted_quantity',
                                                title: 'Accepted Qty',
                                                format: (value) => Number(value) || 0
                                            },
                                            {
                                                key: 'total_cost',
                                                title: 'Total Cost (₹)',
                                                format: (value) => `₹${Number(value).toFixed(2)}` || '₹0.00'
                                            },
                                            {
                                                key: 'delivery_partner_name',
                                                title: 'Delivery Partner',
                                                format: (value) => value || 'N/A'
                                            },
                                            {
                                                key: 'latest_workflow_stage_description',
                                                title: 'Status',
                                                format: (value) => value || 'N/A'
                                            }
                                        ]}
                                        disabled={!purchaseReportList?.length || isLoading}
                                        isLoading={isLoading}
                                    />
                                )}
                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm transition-colors"
                                >
                                    <Filter size={16} className="mr-2" />
                                    Filters
                                    {showFilters ? (
                                        <ChevronUp size={16} className="ml-2" />
                                    ) : (
                                        <ChevronDown size={16} className="ml-2" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Collapsible Filter Section */}
                        {showFilters && (
                            <div className="mt-6 bg-gray-50/50 backdrop-blur-sm rounded-lg border border-gray-200 p-6 shadow-sm">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" key={filterKey}>
                                    {/* Remote Location Select */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Remote Location</label>
                                        <Select
                                            value={filters.location}
                                            onChange={(value) => setFilters(prev => ({ ...prev, location: value }))}
                                            options={[
                                                { label: 'All Locations', value: '' },
                                                ...(roleName === 'Supervisor'
                                                    ? dashboardQboxEntityByauthUserList.map(loc => ({
                                                        label: loc.qboxEntityName,
                                                        value: loc.qboxEntitySno
                                                    }))
                                                    : qboxEntityList.map(loc => ({
                                                        label: loc.qboxEntityName,
                                                        value: loc.qboxEntitySno
                                                    }))
                                                )
                                            ]}
                                            className="w-full transition-all duration-200"
                                        />
                                    </div>

                                    {/* Delivery Aggregator Select */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">All Restaurants</label>
                                        <Select

                                            value={filters.restaurant}
                                            onChange={(value) => setFilters(prev => ({ ...prev, restaurant: value }))}
                                            options={[
                                                { label: 'All Restaurants', value: '' },
                                                ...restaurantList.map(loc => ({
                                                    label: loc.restaurantName,
                                                    value: loc.restaurantSno
                                                }))
                                            ]}
                                            className="w-full transition-all duration-200"
                                        />
                                    </div>


                                    {/* SKU Select */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Restaurant SKU</label>
                                        <Select
                                            value={filters.sku}
                                            onChange={(value) => setFilters(prev => ({ ...prev, sku: value }))}
                                            options={[
                                                { label: 'All Restaurants Sku', value: '' },
                                                ...RestaurantFoodList.map(RestaurantFoodList => ({
                                                    label: RestaurantFoodList.restaurantFoodSku,
                                                    value: RestaurantFoodList.restaurantFoodSkuSno
                                                }))
                                            ]}
                                            className="w-full transition-all duration-200"
                                        />
                                    </div>

                                    {/* Date Input */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Transaction Date</label>
                                        <DatePicker
                                            value={filters.date}
                                            onChange={(value) => setFilters(prev => ({ ...prev, date: value }))}
                                            className="w-full transition-all duration-200"
                                        />
                                    </div>

                                </div>
                                <div className="flex justify-between mt-4">
                                    <div className="w-1/4">
                                        <label className="text-sm font-medium text-gray-700">Delivery Aggregator</label>
                                        <Select
                                            value={filters.aggregator}
                                            onChange={(value) => setFilters(prev => ({ ...prev, aggregator: value }))}
                                            options={[
                                                { label: 'All Aggregators', value: '' },
                                                ...deliveryPartnerList.map(deliveryPartner => ({
                                                    label: deliveryPartner.partnerName,
                                                    value: deliveryPartner.deliveryPartnerSno
                                                }))
                                            ]}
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
                                {/* Action Buttons */}

                            </div>
                        )}
                    </div>

                    <div className=" space-y-6">
                        <div className="overflow-x-auto mt-8">
                            {isLoading ? (
                                <div className='flex flex-col items-center justify-center h-64 shadow-lg rounded-xl bg-white/50 backdrop-blur-sm border border-gray-100'>
                                    <div className="animate-spin h-12 w-12 border-4 border-green-600 border-t-transparent rounded-full mb-4" />
                                    <h3 className='text-xl font-semibold text-gray-700 mb-2'>Loading Purchase Reports...</h3>
                                    <p className='text-gray-500 text-center max-w-md'>
                                        Please wait while we fetch your purchase records
                                    </p>
                                </div>
                            ) : (
                                <div className="w-full">
                                    <PurchaseReportTable
                                        data={purchaseReportList}
                                        loading={isLoading}
                                        onResetFilters={() => {
                                            setFilters({
                                                aggregator: null,
                                                location: null,
                                                restaurant: null,
                                                sku: null,
                                                date: '',
                                                status: null
                                            });
                                            handleSearch();
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default PurchaseReport;