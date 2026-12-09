import { Pool } from "pg";

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  created_at: string;
}

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
  schemaInitialized?: boolean;
};

function getConnectionString(): string {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL;

  if (!url) {
    throw new Error(
      "Environment variable DATABASE_URL atau POSTGRES_URL belum diatur."
    );
  }

  return url;
}

export function getPool(): Pool {
  if (!globalForPg.pgPool) {
    const connectionString = getConnectionString();
    const isLocal =
      connectionString.includes("localhost") ||
      connectionString.includes("127.0.0.1");

    globalForPg.pgPool = new Pool({
      connectionString,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 5,
    });
  }

  return globalForPg.pgPool;
}

const INITIAL_PRODUCTS = [
  {
    name: "Nasi Goreng Spesial",
    price: 18000,
    description:
      "Nasi goreng kampung dengan telur mata sapi, suwiran ayam, dan kerupuk.",
  },
  {
    name: "Ayam Bakar Madu",
    price: 22000,
    description:
      "Ayam bakar bumbu madu manis gurih lengkap dengan lalapan dan sambal terasi.",
  },
  {
    name: "Soto Ayam Lamongan",
    price: 15000,
    description:
      "Kuah kuning hangat dengan suwiran ayam, soun, telur rebus, dan taburan koya.",
  },
  {
    name: "Bakwan Jagung",
    price: 5000,
    description:
      "Gorengan renyah berisi jagung manis dan daun bawang, disajikan hangat.",
  },
  {
    name: "Es Teh Manis",
    price: 5000,
    description:
      "Teh melati seduh segar dengan gula pasir asli dan es batu.",
  },
];

export async function ensureProductsTable(): Promise<void> {
  if (globalForPg.schemaInitialized) {
    return;
  }

  const pool = getPool();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      price INTEGER NOT NULL,
      description TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const countResult = await pool.query<{ count: number }>(
    "SELECT COUNT(*)::int AS count FROM products;"
  );

  if (countResult.rows[0]?.count === 0) {
    for (const item of INITIAL_PRODUCTS) {
      await pool.query(
        "INSERT INTO products (name, price, description) VALUES ($1, $2, $3);",
        [item.name, item.price, item.description]
      );
    }
  }

  globalForPg.schemaInitialized = true;
}

export async function getAllProducts(): Promise<Product[]> {
  await ensureProductsTable();
  const pool = getPool();
  const result = await pool.query<Product>(
    "SELECT id, name, price, description, created_at FROM products ORDER BY id DESC;"
  );
  return result.rows;
}

export async function createProduct(
  name: string,
  price: number,
  description: string
): Promise<Product> {
  await ensureProductsTable();
  const pool = getPool();
  const result = await pool.query<Product>(
    "INSERT INTO products (name, price, description) VALUES ($1, $2, $3) RETURNING id, name, price, description, created_at;",
    [name, price, description]
  );
  return result.rows[0];
}
