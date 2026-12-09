"use client";

import { useState } from "react";
import type { Product } from "@/lib/db";

interface ProductCatalogProps {
  initialProducts: Product[];
  initialError?: string | null;
}

function formatRupiah(value: number): string {
  return "Rp" + new Intl.NumberFormat("id-ID").format(value);
}

export default function ProductCatalog({
  initialProducts,
  initialError = null,
}: ProductCatalogProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(initialError);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          price: Number(price),
          description,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Gagal menambahkan produk.");
      }

      setProducts((prev) => [data.product, ...prev]);
      setName("");
      setPrice("");
      setDescription("");
      setSuccessMsg("Produk berhasil disimpan ke database Postgres.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Kolom Kiri: Form Tambah Produk */}
      <section className="lg:col-span-5">
        <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-stone-900">
            Tambah produk
          </h2>
          <p className="mt-1 text-xs text-stone-500">
            Data disimpan ke database Postgres.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="product-name"
                className="block text-xs font-medium text-stone-700"
              >
                Nama produk
              </label>
              <input
                id="product-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Pecel Lele Sambal Terasi"
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none focus:ring-1 focus:ring-amber-600"
              />
            </div>

            <div>
              <label
                htmlFor="product-price"
                className="block text-xs font-medium text-stone-700"
              >
                Harga (Rp)
              </label>
              <input
                id="product-price"
                type="number"
                required
                min={100}
                step={100}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="15000"
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none focus:ring-1 focus:ring-amber-600"
              />
            </div>

            <div>
              <label
                htmlFor="product-description"
                className="block text-xs font-medium text-stone-700"
              >
                Deskripsi
              </label>
              <textarea
                id="product-description"
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Keterangan singkat menu atau porsi"
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none focus:ring-1 focus:ring-amber-600"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            )}

            {successMsg && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                {successMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Menyimpan..." : "Simpan produk"}
            </button>
          </form>
        </div>
      </section>

      {/* Kolom Kanan: Daftar Produk */}
      <section className="lg:col-span-7">
        <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-stone-100 pb-4">
            <h2 className="text-base font-semibold text-stone-900">
              Daftar produk
            </h2>
            <span className="text-xs font-medium text-stone-500">
              {products.length} produk
            </span>
          </div>

          {products.length === 0 ? (
            <div className="py-10 text-center text-sm text-stone-500">
              {error
                ? "Database belum terhubung. Hubungkan Postgres di Vercel Marketplace lalu muat ulang halaman."
                : "Belum ada menu tersimpan. Tambahkan produk melalui formulir di samping."}
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {products.map((product) => (
                <li
                  key={product.id}
                  className="rounded-lg border border-stone-200 bg-stone-50/70 px-4 py-3.5 transition hover:border-amber-300 hover:bg-amber-50/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-sm font-semibold text-stone-900">
                      {product.name}
                    </h3>
                    <span className="shrink-0 text-sm font-semibold text-amber-800">
                      {formatRupiah(product.price)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    {product.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
