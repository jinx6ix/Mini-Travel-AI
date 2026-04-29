// app/api/itinerary/route.ts
import { NextRequest, NextResponse } from "next/server";
import { generateItinerary, type UserInput } from "@/lib/engine";

export async function POST(req: NextRequest) {
  try {
    const body: UserInput = await req.json();
    const errors: string[] = [];
    if (!body.regions || !Array.isArray(body.regions) || body.regions.length === 0)
      errors.push("Select at least one region");
    if (!body.days || body.days < 1 || body.days > 30)
      errors.push("Days must be between 1 and 30");
    if (!body.budget_usd || body.budget_usd < 100)
      errors.push("Budget must be at least $100");
    if (!body.interests || body.interests.length === 0)
      errors.push("Select at least one interest");
    if (errors.length)
      return NextResponse.json({ success: false, errors }, { status: 400 });

    const result = generateItinerary({ ...body, group_size: body.group_size || 2 });
    return NextResponse.json({ success: true, data: result });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
