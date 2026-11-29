import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

const db = mysqlPool.promise();

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query("SELECT * FROM watches WHERE id = ?", [id]);
    if (rows.length === 0) {
      return NextResponse.json({ message: "Watch not found" }, { status: 404 });
    }
    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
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

    const [result] = await db.query(
      `UPDATE watches
       SET brand = ?, model = ?, movement = ?, strap = ?,
           accuracy_spd = ?, last_worn = ?, purchase_date = ?, warranty_date = ?,
           service_note = ?, coverimage = ?
       WHERE id = ?`,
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
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "Watch not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Watch updated" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const [result] = await db.query("DELETE FROM watches WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "Watch not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Watch deleted" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}