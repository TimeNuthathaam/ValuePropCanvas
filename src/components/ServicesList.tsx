import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Presentation, Trash2, Plus } from 'lucide-react';
import type { Service } from '../types';

export default function ServicesList() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await fetch('/api/services');
      const data = await res.json();
      setServices(data);
    } catch (error) {
      console.error('Failed to fetch services', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteService = async (id: number) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    try {
      await fetch(`/api/services/${id}`, { method: 'DELETE' });
      fetchServices();
    } catch (error) {
      console.error('Failed to delete service', error);
    }
  };

  return (
    <>
      <header className="chat-header">
        <div className="font-medium text-[15px]">Services Dashboard</div>
        <div className="text-[#9ca3af]">⋯</div>
      </header>

      <section className="chat-main">
        {loading ? (
          <article className="message message--ai text-center text-[#9ca3af]">Loading services...</article>
        ) : services.length === 0 ? (
          <article className="message message--ai text-center">
            <p className="text-[#9ca3af] mb-4">No services found. Create your first service to get started.</p>
            <Link to="/new" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d97757] text-[#0b0c10] font-semibold text-sm transition-transform hover:-translate-y-[1px]">
              <Plus size={16} /> Add Service
            </Link>
          </article>
        ) : (
          services.map((service) => (
            <article key={service.id} className="message message--user flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1.5">
                  <h3 className="text-[15px] font-semibold m-0">{service.name}</h3>
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#111217] text-[#9ca3af] border border-[#1f2937]">
                    {service.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${service.status === 'active' ? 'bg-green-900/20 text-green-400 border-green-800/50' : 'bg-gray-800/30 text-gray-400 border-gray-700'}`}>
                    {service.status}
                  </span>
                </div>
                <p className="text-[13px] text-[#9ca3af] m-0 mb-2">{service.target_segment_short}</p>
                <p className="text-[11px] text-gray-500 m-0">Last reviewed: {new Date(service.last_reviewed_at).toLocaleDateString()}</p>
              </div>

              <div className="flex items-center gap-2">
                <Link to={`/services/${service.id}/edit`} className="p-2 rounded-lg bg-[#111217] text-[#9ca3af] hover:text-white hover:bg-[#1f2937] transition-colors border border-[#1f2937]" title="Edit Canvas">
                  <Edit2 size={16} />
                </Link>
                <Link to={`/services/${service.id}/present`} className="p-2 rounded-lg bg-[rgba(217,119,87,0.15)] text-[#d97757] hover:bg-[#d97757] hover:text-[#0b0c10] transition-colors border border-[rgba(217,119,87,0.3)]" title="Present">
                  <Presentation size={16} />
                </Link>
                <button onClick={() => deleteService(service.id)} className="p-2 rounded-lg bg-[#111217] text-gray-500 hover:text-red-400 hover:bg-red-900/20 transition-colors border border-[#1f2937]" title="Delete">
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      <div className="chat-input-bar">
        <div className="chat-input">
          <div className="text-[#9ca3af] text-[13px] px-2 py-1 w-full text-center">
            Select a service to view its Value Proposition Canvas or create a new one.
          </div>
        </div>
      </div>
    </>
  );
}
