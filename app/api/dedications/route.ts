import { NextResponse } from "next/server";
import { getDedications } from "../../lib/dedications";

// The home page polls this every 15 seconds. The CDN holds each answer for 15
// seconds, so however many people have the page open, ParnasYom is asked about
// once per 15 seconds, not once per visitor.
export const dynamic = "force-dynamic";

export async function GET() {
  const dedications = await getDedications();
  return NextResponse.json(
    { dedications },
    { headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=15" } }
  );
}
