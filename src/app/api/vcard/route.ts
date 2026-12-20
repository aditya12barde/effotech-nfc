import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!profile) return new NextResponse('Not found', { status: 404 });

  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${profile.owner_name} - ${profile.business_name}`,
    `ORG:${profile.business_name}`,
    `TEL;TYPE=CELL:${profile.phone}`,
    `ADR;TYPE=WORK:;;${profile.address || ''}`,
    'END:VCARD'
  ].join('\n');

  return new NextResponse(vcard, {
    headers: {
      'Content-Type': 'text/vcard',
      'Content-Disposition': `attachment; filename="${slug}.vcf"`,
    },
  });
}
