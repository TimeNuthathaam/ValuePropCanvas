import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Presentation, Trash2, Plus } from 'lucide-react';
import type { Service, ValueCanvas } from '../types';

interface Props {
  isNew?: boolean;
}

const DynamicList = ({
  label,
  labelColorClass = "text-white",
  items,
  onChange,
  placeholder
}: {
  label: string;
  labelColorClass?: string;
  items: string[];
  onChange: (newItems: string[]) => void;
  placeholder?: string;
}) => {
  const updateItem = (index: number, newVal: string) => {
    const newItems = [...items];
    newItems[index] = newVal;
    onChange(newItems);
  };

  const addItem = () => {
    onChange([...items, '']);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className={`vpc-label ${labelColorClass}`}>{label}</label>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#4b5563] shrink-0"></div>
            <input
              type="text"
              value={item}
              onChange={(e) => updateItem(i, e.target.value)}
              className="vpc-input flex-1 !py-2"
              placeholder={placeholder}
            />
            <button
              type="button"
              onClick={() => removeItem(i)}
              className="p-2 text-[#9ca3af] hover:text-red-400 transition-colors shrink-0"
              title="Remove item"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1.5 text-[13px] text-[#d97757] hover:text-orange-400 transition-colors mt-1 px-2 py-1 rounded-md hover:bg-[#1b1f2a]"
        >
          <Plus size={14} /> Add item
        </button>
      </div>
    </div>
  );
};

export default function ServiceCanvasEditor({ isNew = false }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'Saved' | 'Unsaved'>('Saved');

  const [service, setService] = useState<Partial<Service>>({
    name: '',
    category: 'botox',
    status: 'active',
    target_segment_short: '',
  });

  const [canvas, setCanvas] = useState<Partial<ValueCanvas>>({
    customer_segment_name: '',
    notes_internal: '',
  });

  const [canvasLists, setCanvasLists] = useState({
    customer_jobs: [] as string[],
    pains: [] as string[],
    gains: [] as string[],
    products_services: [] as string[],
    pain_relievers: [] as string[],
    gain_creators: [] as string[],
  });

  useEffect(() => {
    if (!isNew && id) {
      fetchData();
    }
  }, [id, isNew]);

  const fetchData = async () => {
    try {
      const [serviceRes, canvasRes] = await Promise.all([
        fetch(`/api/services/${id}`),
        fetch(`/api/services/${id}/canvas`),
      ]);
      if (serviceRes.ok) setService(await serviceRes.json());
      if (canvasRes.ok) {
        const data = await canvasRes.json();
        setCanvas(data);
        setCanvasLists({
          customer_jobs: data.customer_jobs ? data.customer_jobs.split('\n') : [],
          pains: data.pains ? data.pains.split('\n') : [],
          gains: data.gains ? data.gains.split('\n') : [],
          products_services: data.products_services ? data.products_services.split('\n') : [],
          pain_relievers: data.pain_relievers ? data.pain_relievers.split('\n') : [],
          gain_creators: data.gain_creators ? data.gain_creators.split('\n') : [],
        });
      }
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      let serviceId = id;

      if (isNew) {
        const res = await fetch('/api/services', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(service),
        });
        const newService = await res.json();
        serviceId = newService.id;
      } else {
        await fetch(`/api/services/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(service),
        });
      }

      const canvasToSave = {
        ...canvas,
        customer_jobs: canvasLists.customer_jobs.join('\n'),
        pains: canvasLists.pains.join('\n'),
        gains: canvasLists.gains.join('\n'),
        products_services: canvasLists.products_services.join('\n'),
        pain_relievers: canvasLists.pain_relievers.join('\n'),
        gain_creators: canvasLists.gain_creators.join('\n'),
      };

      await fetch(`/api/services/${serviceId}/canvas`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(canvasToSave),
      });

      setSaveStatus('Saved');
      if (isNew) {
        navigate(`/services/${serviceId}/edit`);
      } else {
        fetchData();
      }
    } catch (error) {
      console.error('Failed to save', error);
      alert('Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, type: 'service' | 'canvas') => {
    setSaveStatus('Unsaved');
    if (type === 'service') {
      setService({ ...service, [e.target.name]: e.target.value });
    } else {
      setCanvas({ ...canvas, [e.target.name]: e.target.value });
    }
  };

  const handleListChange = (listName: keyof typeof canvasLists, newItems: string[]) => {
    setSaveStatus('Unsaved');
    setCanvasLists(prev => ({ ...prev, [listName]: newItems }));
  };

  if (loading) {
    return (
      <>
        <header className="chat-header"><div>Loading...</div></header>
        <section className="chat-main"><article className="message message--ai">Loading canvas data...</article></section>
      </>
    );
  }

  return (
    <>
      <header className="chat-header">
        <div className="flex items-center gap-3">
          <span className="font-medium text-[15px]">{isNew ? 'New Service Canvas' : service.name || 'Editing Service'}</span>
          {!isNew && (
            <Link to={`/services/${id}/present`} className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111217] text-[#9ca3af] hover:text-white border border-[#1f2937] text-[11px] transition-colors">
              <Presentation size={12} /> Present
            </Link>
          )}
        </div>
        <div className={`text-[12px] ${saveStatus === 'Unsaved' ? 'text-[#d97757]' : 'text-[#9ca3af]'}`}>
          {saveStatus}
        </div>
      </header>

      <section className="chat-main">
        
        {/* Service Details */}
        <article className="message message--ai">
          <h3 className="text-[#d97757] text-[15px] font-semibold mt-0 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#d97757]"></span> Service Info
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="vpc-label">Service Name</label>
              <input type="text" name="name" value={service.name || ''} onChange={(e) => handleChange(e, 'service')} className="vpc-input" placeholder="e.g. Botox ลดกราม" />
            </div>
            <div>
              <label className="vpc-label">Category</label>
              <select name="category" value={service.category || ''} onChange={(e) => handleChange(e, 'service')} className="vpc-input">
                <option value="botox">Botox</option>
                <option value="filler">Filler</option>
                <option value="thread">Thread</option>
                <option value="skincare">Skincare</option>
                <option value="surgery">Surgery</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="vpc-label">Target Segment (Short)</label>
              <input type="text" name="target_segment_short" value={service.target_segment_short || ''} onChange={(e) => handleChange(e, 'service')} className="vpc-input" placeholder="e.g. ผู้หญิงวัยทำงาน 25-40 ปี ที่กังวลเรื่องกรามใหญ่" />
            </div>
          </div>
        </article>

        {/* Customer Profile */}
        <article className="message message--user">
          <h3 className="text-white text-[15px] font-semibold mt-0 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#111217] flex items-center justify-center text-[12px] border border-[#1f2937]">C</span> Customer Profile
          </h3>
          <div className="space-y-6">
            <div>
              <label className="vpc-label">Customer Segment Name</label>
              <input type="text" name="customer_segment_name" value={canvas.customer_segment_name || ''} onChange={(e) => handleChange(e, 'canvas')} className="vpc-input" placeholder="e.g. สาวออฟฟิศที่ต้องพบลูกค้า" />
            </div>
            
            <DynamicList
              label="Customer Jobs"
              labelColorClass="text-white"
              items={canvasLists.customer_jobs}
              onChange={(items) => handleListChange('customer_jobs', items)}
              placeholder="งานที่ลูกค้าต้องการทำให้สำเร็จ"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <DynamicList
                label="Gains"
                labelColorClass="text-green-400"
                items={canvasLists.gains}
                onChange={(items) => handleListChange('gains', items)}
                placeholder="ผลลัพธ์ที่ลูกค้าคาดหวัง"
              />
              <DynamicList
                label="Pains"
                labelColorClass="text-red-400"
                items={canvasLists.pains}
                onChange={(items) => handleListChange('pains', items)}
                placeholder="ความกลัว ความเสี่ยง หรือ pain points"
              />
            </div>
          </div>
        </article>

        {/* Value Map */}
        <article className="message message--ai">
          <h3 className="text-[#d97757] text-[15px] font-semibold mt-0 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[rgba(217,119,87,0.18)] flex items-center justify-center text-[12px] border border-[rgba(217,119,87,0.3)]">V</span> Value Map
          </h3>
          <div className="space-y-6">
            <DynamicList
              label="Products & Services"
              labelColorClass="text-[#d97757]"
              items={canvasLists.products_services}
              onChange={(items) => handleListChange('products_services', items)}
              placeholder="โปรแกรมหรือบริการที่นำเสนอ"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <DynamicList
                label="Gain Creators"
                labelColorClass="text-green-400"
                items={canvasLists.gain_creators}
                onChange={(items) => handleListChange('gain_creators', items)}
                placeholder="วิธีที่บริการช่วยสร้าง gains"
              />
              <DynamicList
                label="Pain Relievers"
                labelColorClass="text-blue-400"
                items={canvasLists.pain_relievers}
                onChange={(items) => handleListChange('pain_relievers', items)}
                placeholder="วิธีที่บริการช่วยลด pains"
              />
            </div>
          </div>
        </article>

        {/* Internal Notes */}
        <article className="message message--user">
          <h3 className="text-white text-[15px] font-semibold mt-0 mb-4">Internal Notes</h3>
          <textarea name="notes_internal" value={canvas.notes_internal || ''} onChange={(e) => handleChange(e, 'canvas')} rows={2} className="vpc-input" placeholder="โน้ตภายในทีม เช่น เทคนิคการขาย, ข้อควรระวัง" />
        </article>

      </section>

      <div className="chat-input-bar">
        <div className="chat-input" style={{ padding: '8px 14px' }}>
          <div className="flex-1 text-[#9ca3af] text-[13px] flex items-center">
            {saveStatus === 'Unsaved' ? 'You have unsaved changes.' : 'All changes saved.'}
          </div>
          <button onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Canvas'}
          </button>
        </div>
      </div>
    </>
  );
}
