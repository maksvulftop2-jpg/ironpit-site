import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, phone, brand, model, problem, date } = body;

  if (!name || !phone || !brand || !model || !problem || !date) {
    return NextResponse.json({ error: "Усі поля мають бути заповнені." }, { status: 400 });
  }

  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase не налаштований. Додайте SUPABASE_URL і SUPABASE_SERVICE_ROLE_KEY для збереження заявок." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.from("bookings").insert([
    {
      name,
      phone,
      brand,
      model,
      problem,
      date,
      created_at: new Date().toISOString(),
    },
  ]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, booking: data?.[0] });
}
