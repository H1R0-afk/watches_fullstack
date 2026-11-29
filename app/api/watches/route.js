import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

const db = mysqlPool.promise();

export async function GET() {
  try {
    const [rows] = await db.query("SELECT * FROM watches ORDER BY id ASC");
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      brand,
      model,
      movement,
      strap,
      accuracy_spd = 0,
      last_worn = "",
      purchase_date = "",
      warranty_date = "",
      service_note = "",
      coverimage = "",
    } = body;

    if (!brand || !model || !movement || !strap) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const [result] = await db.query(
      `INSERT INTO watches
       (brand, model, movement, strap, accuracy_spd, last_worn, purchase_date, warranty_date, service_note, coverimage)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        brand,
        model,
        movement,
        strap,
        Number(accuracy_spd),
        last_worn,
        purchase_date,
        warranty_date,
        service_note,
        coverimage,
      ]
    );

    return NextResponse.json({ id: result.insertId, message: "Watch created" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}