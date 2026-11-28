import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

// GET /api/watches
export async function GET() {
  const promisePool = mysqlPool.promise();
  const [rows] = await promisePool.query('SELECT * FROM watches;');
  return NextResponse.json(rows);
}

// POST /api/watches -> Create
export async function POST(request) {
  try {
    const body = await request.json();
    const { brand, model, movement, strap, accuracy_spd, last_worn, wear_count, service_note, coverimage } = body;
    const promisePool = mysqlPool.promise();
    const [result] = await promisePool.query(
      `INSERT INTO watches (brand, model, movement, strap, accuracy_spd, last_worn, wear_count, service_note, coverimage) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        brand,
        model,
        movement,
        strap,
        accuracy_spd ?? 0,
        last_worn ?? "",
        wear_count ?? 0,
        service_note ?? "",
        coverimage ?? ""
      ]
    );
    const [rows] = await promisePool.query(
      `SELECT * FROM watches WHERE id = ?`,
      [result.insertId]
    );
    return NextResponse.json(rows[0], { status: 201 });
  } catch (e) {
    return NextResponse.json(
      { error: e.message },
      { status: 500 }
    );
  }
}