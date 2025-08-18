import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export async function POST(req: Request) {
  try {
    const proto = (req.headers.get("x-forwarded-proto") || "http").toLowerCase()
    const secure = proto === "https"

    const form = await req.formData()
    const email = (form.get("email")?.toString() || "").trim().toLowerCase()
    const password = form.get("password")?.toString() || ""

    if (!email || !password) {
      return NextResponse.json({ error: "Требуются email и пароль" }, { status: 400 })
    }

    const { rows } = await db.query("SELECT * FROM users WHERE lower(email) = lower($1)", [email])
    const user = rows[0]
    if (!user) {
      return NextResponse.json({ error: "Пользователь не найден" }, { status: 401 })
    }

    const valid = await bcrypt.compare(password, String(user.password_hash || ""))
    if (!valid) {
      return NextResponse.json({ error: "Неверный пароль" }, { status: 401 })
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    )

    const res = NextResponse.redirect(new URL("/admin", req.url))
    res.cookies.set("auth_token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
    })
    return res
  } catch (err) {
    console.error("Login error:", err)
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}


