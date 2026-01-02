import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { Pool } from "@neondatabase/serverless";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { userId, role } = await request.json();

    if (!userId || !role) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const client = await pool.connect();
    try {
      const result = await client.query(
        'UPDATE "user" SET role = $1, "updatedAt" = NOW() WHERE id = $2 RETURNING id, role',
        [role, userId]
      );

      if (result.rows.length === 0) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      return NextResponse.json({ success: true, user: result.rows[0] });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error updating user role:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
