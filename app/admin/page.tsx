import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Pool } from "@neondatabase/serverless";
import AdminDashboard from "./admin-dashboard";
import { User as AuthUser } from "@/lib/auth";

// Create database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function getUsers() {
  const client = await pool.connect();
  try {
    // Note the double quotes for camelCase columns
    const result = await client.query(
      'SELECT id, name, email, role, "emailVerified", "createdAt" FROM "user" ORDER BY "createdAt" DESC'
    );
    // Map back to the keys the UI expects (email_verified -> emailVerified if needed, but the UI uses email_verified)
    // Actually, I will map the result so the UI doesn't need to change
    return result.rows.map(row => ({
      ...row,
      email_verified: row.emailVerified,
      created_at: row.createdAt
    }));
  } finally {
    client.release();
  }
}

export default async function AdminPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/login");
  }

  if (session.user.role !== "admin") {
    redirect("/home");
  }

  const users = await getUsers();

  return <AdminDashboard users={users} currentUser={session.user} />;
}
