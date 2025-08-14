// import React from 'react';
// import { Column, Table } from '@components/Table';
// import { RotateCcw } from 'lucide-react';

// interface SalesReportItem {
//   order_date: string;
//   food_sku_name: string;
//   restaurant_id: number;
//   total_revenue: number;
//   qbox_entity_id: number;
//   total_quantity: number;
//   rank_by_revenue: number;
//   delivery_partner_id: number;
//   restaurant_name?: string;
//   delivery_partner_name?: string;
//   qbox_entity_name?: string;
// }

// interface SalesReportTableProps {
//   data: SalesReportItem[];
//   loading: boolean;
//   onResetFilters: () => void;
// }



// export const SalesReportTable: React.FC<SalesReportTableProps> = ({
//   data,
//   loading,
//   onResetFilters
// }) => {
//   const columns: Column<SalesReportItem>[] = [
//     {
//       key: 'sno',
//       header: 'S.No',
//       sortable: false,
//     },
//     {
//       key: 'food_sku_name',
//       header: 'Product',
//       sortable: true,
//     },
//     {
//       key: 'order_date',
//       header: 'Date',
//       sortable: true,
//       render: (item: SalesReportItem) => new Date(item.order_date).toLocaleDateString(),
//     },
//   ];

//   return (
//     <div className="w-full overflow-x-auto">
//       <Table
//         columns={columns}
//         data={data}
//         rowsPerPage={10}
//         initialSortKey="order_date"
//         globalSearch={false}
//         loading={loading}
//         emptyStateMessage="No sales records found"
//         className="min-w-full"
//       />
//     </div>
//   );
// };


import React from 'react';
import { Column, Table } from '@components/Table';
import { RotateCcw } from 'lucide-react';

interface SalesReportItem {
  order_date: string;
  food_sku_name: string;
  restaurant_id: number;
  total_revenue: number;
  qbox_entity_id: number;
  total_quantity: number;
  rank_by_revenue: number;
  delivery_partner_id: number;
  restaurant_name?: string;
  delivery_partner_name?: string;
  qbox_entity_name?: string;
}

interface SalesReportTableProps {
  data: SalesReportItem[];
  loading: boolean;
  onResetFilters: () => void;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'short' });
  const year = date.getFullYear();
  return `${day}-${month.toLowerCase()}-${year}`;
};


export const SalesReportTable: React.FC<SalesReportTableProps> = ({
  data,
  loading,
  onResetFilters
}) => {

  const columns: Column<SalesReportItem>[] = [
    {
      key: 'sno',
      header: 'S.No',
      sortable: false,
    },
    {
      key: 'food_sku_name',
      header: 'Restaurant SKU',
      sortable: true,
    },
    {
      key: 'restaurant_name',
      header: 'Restaurant',
      sortable: true,
      render: (item: SalesReportItem) => item.restaurant_name || 'N/A',
    },
    {
      key: 'qbox_entity_name',
      header: 'Delivery Location',
      sortable: true,
      render: (item: SalesReportItem) => item.qbox_entity_name || 'N/A',
    },
    {
      key: 'delivery_partner_name',
      header: 'Partner',
      sortable: true,
      render: (item: SalesReportItem) => item.delivery_partner_name || 'N/A',
    },
    {
      key: 'order_date',
      header: 'Date',
      sortable: true,
      render: (item: SalesReportItem) => item.order_date
        ? formatDate(item.order_date)
        : 'N/A',
    },
  ];

  return (

    <div className="w-full overflow-x-auto">
      <Table
        columns={columns}
        data={data}
        rowsPerPage={10}
        initialSortKey="order_date"
        globalSearch={false}
        loading={loading}
        emptyStateMessage="No sales records found"
        className="min-w-full"
      />
    </div>
  );
};