import postgres from "postgres";

let _sql: ReturnType<typeof postgres> | null = null;
function getSql() {
  if (_sql) return _sql;
  const connectionString = process.env.POSTGRES_URL ?? process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "Missing POSTGRES_URL or DATABASE_URL environment variable for database connection."
    );
  }
  const sslOption = process.env.NODE_ENV === "production" ? "require" : undefined;
  _sql = postgres(connectionString, { ssl: sslOption as any });
  return _sql;
}

async function listInvoices() {
  const sql = getSql();
  const data = await sql`
    SELECT invoices.amount, customers.name
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE invoices.amount = 666;
  `;

  return data;
}

export async function GET() {
  try {
    return Response.json(await listInvoices());
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}
