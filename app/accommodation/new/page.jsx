'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';

const AMENITIES = ['WiFi', 'AC', 'Laundry', 'Mess', 'Gym', 'Power Backup', 'Parking', 'Study Room', 'CCTV'];

export default function NewAccommodationPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [form, setForm] = useState({
    title: '', description: '', location: '', rent: '', roomType: 'single',
    amenities: [], images: [''], contactPhone: '',
  });
  const [saving, setSaving] = useState(false);

  if (status === 'loading') return <div className="p-10 text-center">Loading…</div>;
  if (!session) return (
    <div className="p-10 text-center">
      <p className="opacity-80 mb-4">Please sign in to post an accommodation.</p>
      <Link href="/auth/signin" className="btn-neon">Sign In</Link>
    </div>
  );

  const set = (k, v) => setForm({ ...form, [k]: v });
  const toggleAmenity = (a) =>
    setForm({ ...form, amenities: form.amenities.includes(a) ? form.amenities.filter(x => x !== a) : [...form.amenities, a] });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch('/api/listings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        type: 'accommodation',
        rent: Number(form.rent) || 0,
        price: Number(form.rent) || 0,
        images: form.images.filter(Boolean),
      }),
    });
    setSaving(false);
    if (res.ok) router.push('/accommodation');
    else alert('Failed to publish.');
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-display font-bold mb-6">Post your <span className="text-gradient">place</span></h1>
      <form onSubmit={submit} className="glass rounded-3xl p-6 space-y-4">
        <input className="input" required placeholder="Title (e.g. Cozy 1BHK near IIT Delhi)"
          value={form.title} onChange={(e) => set('title', e.target.value)} />
        <input className="input" required placeholder="Location (e.g. Hauz Khas, Delhi)"
          value={form.location} onChange={(e) => set('location', e.target.value)} />
        <div className="grid sm:grid-cols-2 gap-3">
          <input className="input" required type="number" placeholder="Monthly rent ₹"
            value={form.rent} onChange={(e) => set('rent', e.target.value)} />
          <select className="input" value={form.roomType} onChange={(e) => set('roomType', e.target.value)}>
            <option value="single">Single Room</option>
            <option value="shared">Shared Room</option>
            <option value="studio">Studio</option>
            <option value="1bhk">1 BHK</option>
            <option value="2bhk">2 BHK</option>
            <option value="other">Other</option>
          </select>
        </div>
        <textarea className="input min-h-[100px]" placeholder="Describe the place, neighbourhood, rules…"
          value={form.description} onChange={(e) => set('description', e.target.value)} />
        <div>
          <p className="text-sm opacity-80 mb-2">Amenities</p>
          <div className="flex flex-wrap gap-2">
            {AMENITIES.map((a) => (
              <button type="button" key={a} onClick={() => toggleAmenity(a)}
                className={`px-3 py-1 rounded-full text-xs border transition ${
                  form.amenities.includes(a)
                    ? 'bg-gradient-to-r from-neon to-magenta text-white border-transparent'
                    : 'border-white/30 opacity-80'
                }`}>{a}</button>
            ))}
          </div>
        </div>
        <input className="input" placeholder="Image URL" value={form.images[0]} onChange={(e) => set('images', [e.target.value])} />
        <input className="input" placeholder="Contact phone" value={form.contactPhone} onChange={(e) => set('contactPhone', e.target.value)} />
        <button disabled={saving} className="btn-neon w-full">{saving ? 'Posting…' : 'Publish Listing'}</button>

        <style jsx>{`
          .input { width: 100%; padding: 0.65rem 1rem; border-radius: 0.75rem;
            background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); outline: none; }
          .input:focus { border-color: #00F0FF; box-shadow: 0 0 0 3px rgba(0,240,255,0.25); }
        `}</style>
      </form>
    </div>
  );
}
