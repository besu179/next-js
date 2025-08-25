import { NextResponse } from 'next/server';

const OMDB_BASE_URL = 'https://www.omdbapi.com/';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q')?.trim();
    const page = searchParams.get('page') ?? '1';
    const apiKey = process.env.OMDB_API_KEY || 'thewdb';

    if (!query) {
      return NextResponse.json({ error: 'Missing q' }, { status: 400 });
    }

    const url = `${OMDB_BASE_URL}?apikey=${apiKey}&type=movie&s=${encodeURIComponent(
      query
    )}&page=${encodeURIComponent(page)}`;

    const res = await fetch(url, { next: { revalidate: 60 } });
    const data = await res.json();

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}


