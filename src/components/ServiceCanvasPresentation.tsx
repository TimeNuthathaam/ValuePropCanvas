import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Edit2 } from 'lucide-react';
import type { Service, ValueCanvas } from '../types';

export default function ServiceCanvasPresentation() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [service, setService] = useState<Service | null>(null);
  const [canvas, setCanvas] = useState<ValueCanvas | null>(null);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [serviceRes, canvasRes] = await Promise.all([
        fetch(`/api/services/${id}`),
        fetch(`/api/services/${id}/canvas`),
      ]);
      if (serviceRes.ok) setService(await serviceRes.json());
      if (canvasRes.ok) setCanvas(await canvasRes.json());
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <>
      <header className="chat-header"><div>Loading...</div></header>
      <section className="chat-main"><article className="message message--ai">Loading presentation...</article></section>
    </>
  );

  if (!service || !canvas) return (
    <>
      <header className="chat-header"><div>Error</div></header>
      <section className="chat-main"><article className="message message--user">Service not found.</article></section>
    </>
  );

  const renderList = (text: string) => {
    if (!text) return <p className="text-[#9ca3af] italic text-[13px] m-0">No data</p>;
    return (
      <ul className="list-disc list-inside space-y-1.5 text-[14px] text-[#fefefe] m-0 p-0">
        {text.split('\n').map((line, i) => {
          const cleanLine = line.replace(/^- /, '').trim();
          return cleanLine ? <li key={i}>{cleanLine}</li> : null;
        })}
      </ul>
    );
  };

  return (
    <>
      <header className="chat-header">
        <div>
          <span className="font-medium text-[15px]">{service.name}</span>
          <span className="ml-3 text-[12px] text-[#9ca3af] hidden sm:inline">{service.target_segment_short}</span>
        </div>
        <Link to={`/services/${id}/edit`} className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111217] text-[#9ca3af] hover:text-white border border-[#1f2937] text-[11px] transition-colors">
          <Edit2 size={12} /> Edit
        </Link>
      </header>

      <section className="chat-main">
        
        {/* Customer Profile */}
        <article className="message message--user">
          <div className="flex items-center gap-3 mb-6 border-b border-[#1f2937] pb-4">
            <div className="w-10 h-10 rounded-full bg-[#111217] flex items-center justify-center text-[16px] font-bold border border-[#1f2937]">C</div>
            <div>
              <h2 className="text-[18px] font-semibold m-0">Customer Profile</h2>
              <p className="text-[13px] text-[#9ca3af] m-0">{canvas.customer_segment_name || 'Target Audience'}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="vpc-label text-white">Customer Jobs</h3>
              <div className="bg-[#0d0f14] p-4 rounded-xl border border-[#1f2937]">
                {renderList(canvas.customer_jobs)}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="vpc-label text-green-400">Gains</h3>
                <div className="bg-[#0d0f14] p-4 rounded-xl border border-[#1f2937]">
                  {renderList(canvas.gains)}
                </div>
              </div>
              <div>
                <h3 className="vpc-label text-red-400">Pains</h3>
                <div className="bg-[#0d0f14] p-4 rounded-xl border border-[#1f2937]">
                  {renderList(canvas.pains)}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Value Map */}
        <article className="message message--ai">
          <div className="flex items-center gap-3 mb-6 border-b border-[rgba(217,119,87,0.2)] pb-4">
            <div className="w-10 h-10 rounded-full bg-[rgba(217,119,87,0.18)] text-[#d97757] flex items-center justify-center text-[16px] font-bold border border-[rgba(217,119,87,0.3)]">V</div>
            <div>
              <h2 className="text-[18px] font-semibold text-[#d97757] m-0">Value Proposition</h2>
              <p className="text-[13px] text-[#9ca3af] m-0">What we offer</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="vpc-label text-[#d97757]">Products & Services</h3>
              <div className="bg-[#0d0f14] p-4 rounded-xl border border-[#1f2937]">
                {renderList(canvas.products_services)}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="vpc-label text-green-400">Gain Creators</h3>
                <div className="bg-[#0d0f14] p-4 rounded-xl border border-[#1f2937]">
                  {renderList(canvas.gain_creators)}
                </div>
              </div>
              <div>
                <h3 className="vpc-label text-blue-400">Pain Relievers</h3>
                <div className="bg-[#0d0f14] p-4 rounded-xl border border-[#1f2937]">
                  {renderList(canvas.pain_relievers)}
                </div>
              </div>
            </div>
          </div>
        </article>

      </section>
      
      <div className="chat-input-bar">
        <div className="chat-input">
          <div className="text-[#9ca3af] text-[13px] px-2 py-1 w-full text-center">
            Presentation Mode - Read Only
          </div>
        </div>
      </div>
    </>
  );
}
