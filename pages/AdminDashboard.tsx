import React, { useState } from 'react';
import { MOCK_FUNDRAISERS } from '../constants';
import { VerificationStatus } from '../types';
import { CheckCircle, XCircle, FileText, AlertTriangle } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [items, setItems] = useState(MOCK_FUNDRAISERS);
  const [filter, setFilter] = useState<VerificationStatus | 'All'>('All');

  const handleVerify = (id: string, approved: boolean) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: approved ? VerificationStatus.VERIFIED : VerificationStatus.REJECTED };
      }
      return item;
    }));
  };

  const filteredItems = items.filter(i => filter === 'All' || i.status === filter);

  // Calculate stats
  const pendingCount = items.filter(i => i.status === VerificationStatus.PENDING).length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Verification Dashboard</h1>
          <p className="text-gray-500 text-sm">Review and approve community fundraisers</p>
        </div>
        <div className="bg-yellow-50 text-yellow-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center">
          <AlertTriangle size={16} className="mr-2" />
          {pendingCount} Pending Reviews
        </div>
      </div>

      {/* Filters */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg inline-flex mb-6">
        {['All', VerificationStatus.PENDING, VerificationStatus.VERIFIED, VerificationStatus.REJECTED].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status as any)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              filter === status ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 font-semibold text-gray-700">Fundraiser</th>
                <th className="px-6 py-3 font-semibold text-gray-700">Category</th>
                <th className="px-6 py-3 font-semibold text-gray-700">Docs</th>
                <th className="px-6 py-3 font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 font-semibold text-gray-700 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredItems.map(item => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img src={item.imageUrl} alt="" className="h-10 w-10 rounded-lg object-cover mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">{item.title}</div>
                        <div className="text-gray-500 text-xs">by {item.organizer}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs border border-gray-200">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 flex items-center gap-1 hover:underline text-xs">
                      <FileText size={14} /> View Proof
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      item.status === VerificationStatus.VERIFIED ? 'bg-green-50 text-green-700 border-green-200' :
                      item.status === VerificationStatus.PENDING ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                      'bg-red-50 text-red-700 border-red-200'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {item.status === VerificationStatus.PENDING && (
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleVerify(item.id, true)}
                          className="p-1.5 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                          title="Approve"
                        >
                          <CheckCircle size={18} />
                        </button>
                        <button 
                          onClick={() => handleVerify(item.id, false)}
                          className="p-1.5 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                          title="Reject"
                        >
                          <XCircle size={18} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                    No items found for this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;