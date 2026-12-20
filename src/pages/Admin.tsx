import { useEffect, useState } from 'react';
import { Lead } from '../types';
import { Navbar } from '../components/layout/Navbar';
import { Mail, Phone, MapPin, Calendar, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';

export default function Admin() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/leads')
      .then(res => res.json())
      .then(data => {
        // sort by newest
        const sorted = data.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setLeads(sorted);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-32">
        
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-blue-dark flex items-center justify-center shrink-0 shadow-lg">
             <LayoutDashboard className="w-6 h-6 text-brand-yellow" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm">Manage customer inquiries and solar installation requests.</p>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-1">Total Leads</p>
              <h2 className="text-3xl font-bold font-display text-gray-900">{leads.length}</h2>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.1}} className="bg-brand-green/10 p-6 rounded-2xl shadow-sm border border-brand-green/20 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-brand-green-dark uppercase tracking-widest mb-1">New Inquiries</p>
              <h2 className="text-3xl font-bold font-display text-brand-green-dark">{leads.filter(l => l.status === 'New').length}</h2>
            </div>
          </motion.div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="font-semibold text-gray-800">Recent Customer Inquiries</h2>
          </div>
          
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex justify-center items-center h-48">
                <div className="w-8 h-8 rounded-full border-4 border-brand-green border-t-transparent animate-spin"></div>
              </div>
            ) : leads.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <p>No inquiries found yet.</p>
              </div>
            ) : (
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-6 py-4">Customer Details</th>
                    <th className="px-6 py-4">Requirement</th>
                    <th className="px-6 py-4">Message</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900 mb-1">{lead.name}</div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1"><Phone className="w-3 h-3" /> {lead.mobile}</div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500"><MapPin className="w-3 h-3" /> {lead.address}</div>
                      </td>
                      <td className="px-6 py-4 font-medium text-brand-blue-dark">
                        {lead.requirement}
                      </td>
                      <td className="px-6 py-4 max-w-xs truncate" title={lead.message}>
                        {lead.message || '-'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gray-400" />
                          {new Date(lead.date).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-3 py-1 rounded-full bg-brand-yellow text-brand-blue-dark text-xs font-bold uppercase tracking-wider">
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
