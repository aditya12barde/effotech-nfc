'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { QRCodeCanvas } from 'qrcode.react';

export default function DashboardPage() {
  const [form, setForm] = useState({
    slug: '',
    business_name: '',
    owner_name: '',
    tagline: '',
    phone: '',
    whatsapp: '',
    address: '',
    maps_url: '',
    review_url: '',
    instagram: ''
  });
  const [createdSlug, setCreatedSlug] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const cleanSlug = form.slug.toLowerCase().trim().replace(/\s+/g, '-');

    const { error } = await supabase.from('profiles').insert([{ ...form, slug: cleanSlug }]);
    setLoading(false);

    if (error) {
      alert('Error: ' + error.message);
    } else {
      setCreatedSlug(cleanSlug);
      alert('Client NFC Profile Created Successfully!');
    }
  };

  const liveUrl = typeof window !== 'undefined' ? `${window.location.origin}/${createdSlug}` : '';

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-1">Effotech Solutions — NFC Admin</h1>
        <p className="text-sm text-slate-400 mb-6">Naye client ki digital profile aur QR code banayein</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="URL Slug (e.g. sharma-kirana)" className="p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, slug: e.target.value })} />
            <input required placeholder="Business Name" className="p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, business_name: e.target.value })} />
            <input required placeholder="Owner Name" className="p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, owner_name: e.target.value })} />
            <input placeholder="Tagline (e.g. Best Electronics in Dewas)" className="p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, tagline: e.target.value })} />
            <input required placeholder="Phone (+919876543210)" className="p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, phone: e.target.value })} />
            <input required placeholder="WhatsApp (919876543210)" className="p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, whatsapp: e.target.value })} />
          </div>
          <input placeholder="Shop Address" className="w-full p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, address: e.target.value })} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input placeholder="Google Maps URL" className="p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, maps_url: e.target.value })} />
            <input placeholder="Google Review URL" className="p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, review_url: e.target.value })} />
            <input placeholder="Instagram URL" className="p-3 bg-slate-800 rounded-lg border border-slate-700" onChange={e => setForm({ ...form, instagram: e.target.value })} />
          </div>

          <button disabled={loading} type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold">
            {loading ? 'Creating...' : 'Create Client Profile & QR'}
          </button>
        </form>

        {createdSlug && (
          <div className="mt-8 p-6 bg-slate-800 rounded-xl text-center">
            <p className="text-sm text-emerald-400 font-semibold mb-2">Profile Live! NFC Card par yeh URL write karein:</p>
            <a href={`/${createdSlug}`} target="_blank" className="text-blue-400 underline break-all block mb-4">
              {liveUrl}
            </a>
            <div className="bg-white p-4 inline-block rounded-xl">
              <QRCodeCanvas value={liveUrl} size={180} />
            </div>
            <p className="text-xs text-slate-400 mt-3">Right-click on QR -&gt; Save Image to print on card</p>
          </div>
        )}
      </div>
    </div>
  );
}
