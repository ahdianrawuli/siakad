import { NextRequest } from 'next/server';

export async function GET(req: NextRequest, { params }: { params: { path: string[] } }) {
  const path = params.path.join('/');
  const url = `${process.env.CURRICULUM_SERVICE_HOST}/${path}${req.nextUrl.search}`;
  
  const res = await fetch(url, {
    headers: {
      ...Object.fromEntries(req.headers),
      host: new URL(process.env.CURRICULUM_SERVICE_HOST!).host,
    },
  });
  
  return new Response(res.body, {
    status: res.status,
    headers: res.headers,
  });
}

export async function POST(req: NextRequest, { params }: { params: { path: string[] } }) {
  const path = params.path.join('/');
  const url = `${process.env.CURRICULUM_SERVICE_HOST}/${path}${req.nextUrl.search}`;
  
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      ...Object.fromEntries(req.headers),
      host: new URL(process.env.CURRICULUM_SERVICE_HOST!).host,
    },
    body: req.body,
    duplex: 'half',
  } as RequestInit);
  
  return new Response(res.body, {
    status: res.status,
    headers: res.headers,
  });
}

export async function PUT(req: NextRequest, { params }: { params: { path: string[] } }) {
  const path = params.path.join('/');
  const url = `${process.env.CURRICULUM_SERVICE_HOST}/${path}${req.nextUrl.search}`;
  
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      ...Object.fromEntries(req.headers),
      host: new URL(process.env.CURRICULUM_SERVICE_HOST!).host,
    },
    body: req.body,
    duplex: 'half',
  } as RequestInit);
  
  return new Response(res.body, {
    status: res.status,
    headers: res.headers,
  });
}

export async function DELETE(req: NextRequest, { params }: { params: { path: string[] } }) {
  const path = params.path.join('/');
  const url = `${process.env.CURRICULUM_SERVICE_HOST}/${path}${req.nextUrl.search}`;
  
  const res = await fetch(url, {
    method: 'DELETE',
    headers: {
      ...Object.fromEntries(req.headers),
      host: new URL(process.env.CURRICULUM_SERVICE_HOST!).host,
    },
  });
  
  return new Response(res.body, {
    status: res.status,
    headers: res.headers,
  });
}

export async function PATCH(req: NextRequest, { params }: { params: { path: string[] } }) {
  const path = params.path.join('/');
  const url = `${process.env.CURRICULUM_SERVICE_HOST}/${path}${req.nextUrl.search}`;
  
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      ...Object.fromEntries(req.headers),
      host: new URL(process.env.CURRICULUM_SERVICE_HOST!).host,
    },
    body: req.body,
    duplex: 'half',
  } as RequestInit);
  
  return new Response(res.body, {
    status: res.status,
    headers: res.headers,
  });
}
