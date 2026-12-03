import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  MoreHorizontal, 
  CheckCircle2, 
  Clock, 
  AlertCircle 
} from 'lucide-react';

const INITIAL_ORDERS = [
  { id: 'ORD-9281', customer: 'Sophia Montgomery', email: 'sophia.m@example.com', product: 'Pro Plan Subscription', amount: '$240.00', status: 'Completed', date: 'Just now' },
  { id: 'ORD-9280', customer: 'Liam Henderson', email: 'liam.h@example.com', product: 'Cloud Storage 1TB', amount: '$89.00', status: 'Completed', date: '25 mins ago' },
  { id: 'ORD-9279', customer: 'Amina Al-Mansoor', email: 'amina.m@example.com', product: 'Team Seat License (x5)', amount: '$450.00', status: 'Pending', date: '1 hour ago' },
  { id: 'ORD-9278', customer: 'Lucas Vance', email: 'lucas.v@example.com', product: 'API Analytics Add-on', amount: '$120.00', status: 'In Progress', date: '3 hours ago' },
  { id: 'ORD-9277', customer: 'Elena Rostova', email: 'elena.r@example.com', product: 'Developer Portal Kit', amount: '$310.00', status: 'Completed', date: 'Yesterday' },
  { id: 'ORD-9276', customer: 'Marcus Chen', email: 'marcus.c@example.com', product: 'Enterprise Setup', amount: '$1,200.00', status: 'Pending', date: '2 days ago' },
];

export default function RecentTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredOrders = INITIAL_ORDERS.filter((order) => {
    const matchesSearch = 
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || order.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Completed
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-200 dark:border-amber-900/60">
            <Clock className="w-3.5 h-3.5" />
            Pending
          </span>
        );
      case 'In Progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60">
            <AlertCircle className="w-3.5 h-3.5" />
            In Progress
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Header & Controls */}
      <div className="p-5 border-b border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Recent Transactions</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Overview of latest customer orders and payments</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-48 sm:w-56 pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg text-xs">
            {['All', 'Completed', 'Pending', 'In Progress'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                  filterStatus === status
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50/75 dark:bg-slate-950/50 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-200/80 dark:border-slate-800">
            <tr>
              <th className="py-3.5 px-5">Order ID</th>
              <th className="py-3.5 px-5">Customer</th>
              <th className="py-3.5 px-5">Product</th>
              <th className="py-3.5 px-5">Amount</th>
              <th className="py-3.5 px-5">Status</th>
              <th className="py-3.5 px-5">Date</th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr 
                  key={order.id} 
                  className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-3.5 px-5 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                    {order.id}
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900 dark:text-white">{order.customer}</span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">{order.email}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-slate-600 dark:text-slate-300">
                    {order.product}
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-slate-900 dark:text-slate-100">
                    {order.amount}
                  </td>
                  <td className="py-3.5 px-5">
                    {getStatusBadge(order.status)}
                  </td>
                  <td className="py-3.5 px-5 text-xs text-slate-500 dark:text-slate-400">
                    {order.date}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-500 dark:text-slate-400 text-sm">
                  No orders found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="p-3.5 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/20 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>Showing {filteredOrders.length} of {INITIAL_ORDERS.length} orders</span>
        <button className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
          View all transactions &rarr;
        </button>
      </div>
    </div>
  );
}

