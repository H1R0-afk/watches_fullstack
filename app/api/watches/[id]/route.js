import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

// GET /api/watches/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const promisePool = mysqlPool.promise();
  const [rows] = await promisePool.query(
    `SELECT * FROM watches WHERE id = ?`,
    [id]
  );
  if (rows.length === 0) {
    return NextResponse.json(
      { message: `Watch with id ${id} not found.` },
      { status: 404 }
    );
  }
  return NextResponse.json(rows[0]);
}

// PUT /api/watches/:id -> Update
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { brand, model, movement, strap, accuracy_spd, last_worn, wear_count, service_note, coverimage } = body;
    const promisePool = mysqlPool.promise();
    const [exists] = await promisePool.query(
      `SELECT id FROM watches WHERE id = ?`,
      [id]
    );
    if (exists.length === 0) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }
    await promisePool.query(
      `UPDATE watches
       SET brand = ?, model = ?, movement = ?, strap = ?, accuracy_spd = ?, last_worn = ?, wear_count = ?, service_note = ?, coverimage = ?
       WHERE id = ?`,
      [
        brand,
        model,
        movement,
        strap,
        accuracy_spd ?? 0,
        last_worn ?? "",
        wear_count ?? 0,
        service_note ?? "",
        coverimage ?? "",
        id
      ]
    );
    const [rows] = await promisePool.query(
      `SELECT * FROM watches WHERE id = ?`,
      [id]
    );
    return NextResponse.json(rows[0]);
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

// DELETE /api/watches/:id -> Delete
export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    const promisePool = mysqlPool.promise();
    const [exists] = await promisePool.query(
      `SELECT id FROM watches WHERE id = ?`,
      [id]
    );
    if (exists.length === 0) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }
    await promisePool.query('DELETE FROM watches WHERE id = ?', [id]);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}