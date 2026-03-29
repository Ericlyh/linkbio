import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'links.json');

export async function GET() {
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  
  if (body.type === 'updateProfile') {
    data.profile = { ...data.profile, ...body.profile };
  } else if (body.type === 'addLink') {
    data.links.push({ id: Date.now().toString(), ...body.link });
  } else if (body.type === 'updateLink') {
    const idx = data.links.findIndex((l: any) => l.id === body.link.id);
    if (idx !== -1) data.links[idx] = body.link;
  } else if (body.type === 'deleteLink') {
    data.links = data.links.filter((l: any) => l.id !== body.id);
  }
  
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  return NextResponse.json(data);
}
