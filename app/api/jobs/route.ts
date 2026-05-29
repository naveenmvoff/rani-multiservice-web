import { NextResponse } from "next/server";

export async function GET() {
  const url = process.env.JOBS_API_URL;

  if (!url) {
    return NextResponse.json(
      { success: false, error: "JOBS_API_URL is not configured" },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(url, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: `Jobs API returned ${res.status}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch jobs" },
      { status: 502 }
    );
  }
}
