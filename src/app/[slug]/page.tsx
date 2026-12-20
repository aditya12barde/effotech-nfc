import { supabase } from '@/lib/supabase';
import { Phone, MessageCircle, MapPin, Star, ExternalLink, Download } from 'lucide-react';

export default async function ProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6 text-center">
        <div>
          <h1 className="text-2xl font-bold mb-2">Profile Not Found</h1>
          <p className="text-slate-400">Powered by Effotech Solutions</p>
        </div>
      </div>
    );
  }

  const whatsappUrl = 'https://' + 'wa.me/' + profile.whatsapp + '?text=Hello%20' + encodeURIComponent(profile.business_name);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between">
        <div>
          <div className="h-28 bg-gradient-to-r from-blue-600 to-indigo-600 relative" />

          <div className="px-6 pb-6 -mt-12 text-center">
            <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-900 mx-auto flex items-center justify-center text-3xl font-bold text-blue-400 shadow-lg">
              {profile.business_name.charAt(0)}
            </div>
            <h1 className="text-2xl font-bold mt-3">{profile.business_name}</h1>
            <p className="text-sm text-blue-400 font-medium">{profile.owner_name}</p>
            {profile.tagline && <p className="text-xs text-slate-400 mt-1">{profile.tagline}</p>}
          </div>

          <div className="px-6 mb-6">
            <a
              href={`/api/vcard?slug=${profile.slug}`}
              className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold flex items-center justify-center gap-2 transition shadow-lg shadow-blue-600/20"
            >
              <Download className="w-5 h-5" /> Save Contact to Phone
            </a>
          </div>

          <div className="px-6 grid grid-cols-2 gap-3 mb-6">
            <a
              href={`tel:${profile.phone}`}
              className="p-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center gap-2 text-sm font-medium"
            >
              <Phone className="w-4 h-4 text-emerald-400" /> Call Now
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              className="p-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center gap-2 text-sm font-medium"
            >
              <MessageCircle className="w-4 h-4 text-green-400" /> WhatsApp
            </a>
            {profile.maps_url && (
              <a
                href={profile.maps_url}
                target="_blank"
                className="p-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center gap-2 text-sm font-medium"
              >
                <MapPin className="w-4 h-4 text-red-400" /> Location
              </a>
            )}
            {profile.review_url && (
              <a
                href={profile.review_url}
                target="_blank"
                className="p-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center gap-2 text-sm font-medium"
              >
                <Star className="w-4 h-4 text-yellow-400" /> Rate Us 5★
              </a>
            )}
          </div>

          <div className="px-6 space-y-3 text-sm text-slate-300">
            {profile.address && (
              <div className="p-3.5 bg-slate-800/40 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Address</p>
                <p>{profile.address}</p>
              </div>
            )}
            {profile.instagram && (
              <a
                href={profile.instagram}
                target="_blank"
                className="w-full p-3.5 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-pink-500/30 rounded-xl flex items-center justify-center gap-2 text-pink-300 font-medium"
              >
                <ExternalLink className="w-4 h-4" /> Follow on Instagram
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 py-4 border-t border-slate-800/80 text-center text-xs text-slate-500">
          Smart NFC Profile by <span className="text-slate-300 font-semibold">Effotech Solutions</span>
        </div>
      </div>
    </div>
  );
}
