import { NextRequest, NextResponse } from "next/server";
import { createProduct, getAllProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await getAllProducts();
    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal mengambil data produk";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const description =
      typeof body?.description === "string" ? body.description.trim() : "";
    const rawPrice = Number(body?.price);

    if (!name) {
      return NextResponse.json(
        { error: "Nama produk wajib diisi." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(rawPrice) || rawPrice <= 0) {
      return NextResponse.json(
        { error: "Harga produk harus berupa angka lebih dari 0." },
        { status: 400 }
      );
    }

    if (!description) {
      return NextResponse.json(
        { error: "Deskripsi produk wajib diisi." },
        { status: 400 }
      );
    }

    const product = await createProduct(name, Math.round(rawPrice), description);
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal menyimpan produk";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
