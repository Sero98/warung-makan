import { NextResponse } from "next/server";
import { ensureProductsTable, getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureProductsTable();
    const pool = getPool();
    const result = await pool.query<{
      server_time: string;
      total_products: number;
    }>(
      "SELECT NOW()::text AS server_time, (SELECT COUNT(*)::int FROM products) AS total_products;"
    );

    const row = result.rows[0];

    return NextResponse.json(
      {
        status: "ok",
        service: "Warung Makan Nusantara",
        author: "Ardiansyah (241011700904)",
        database: "connected",
        totalProducts: row?.total_products ?? 0,
        databaseTime: row?.server_time ?? null,
      },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Database connection failed";

    return NextResponse.json(
      {
        status: "error",
        service: "Warung Makan Nusantara",
        database: "disconnected",
        error: message,
      },
      { status: 500 }
    );
  }
}
