import Link from "next/link";
import ProductCatalog from "@/components/ProductCatalog";
import { getAllProducts, type Product } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products: Product[] = [];
  let dbError: string | null = null;

  try {
    products = await getAllProducts();
  } catch (err) {
    dbError =
      err instanceof Error
        ? err.message
        : "Gagal terhubung ke database Postgres.";
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            Katalog Produk
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900">
            Warung Makan Nusantara
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Masakan rumahan hangat, lauk pilihan, dan minuman segar. Buka setiap hari pukul 08.00 – 21.00 WIB.
          </p>
        </div>

        <Link
          href="/health"
          className="inline-flex items-center gap-2 self-start rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 shadow-sm transition hover:border-stone-300 hover:bg-stone-50 sm:self-auto"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              dbError ? "bg-red-500" : "bg-emerald-500"
            }`}
          />
          Status Database (/health)
        </Link>
      </header>

      <main className="flex-1">
        <ProductCatalog initialProducts={products} initialError={dbError} />
      </main>

      <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-stone-200 pt-5 text-xs text-stone-500 sm:flex-row sm:items-center">
        <p>Dibuat oleh Ardiansyah, NIM 241011700904</p>
        <p>Tugas Cloud Computing, di-deploy di Vercel</p>
      </footer>
    </div>
  );
}
