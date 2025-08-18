"use server"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { UserProfile } from "@/lib/types"
import nodemailer from "nodemailer"

function slugify(input: string): string {
  const map: Record<string, string> = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k",
    л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "c",
    ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
  }
  return input
    .toLowerCase()
    .split("")
    .map((ch) => map[ch] ?? ch)
    .join("")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

export async function signIn(prevState: any, formData: FormData) {
  const email = formData.get("email")?.toString().trim().toLowerCase()
  const password = formData.get("password")?.toString()
  if (!email || !password) return { error: "Требуются email и пароль" }
  const { rows } = await db.query("SELECT * FROM users WHERE lower(email) = lower($1)", [email])
  const user = rows[0]
  if (!user) return { error: "Пользователь не найден" }
  const valid = await bcrypt.compare(password, user.password_hash)
  if (!valid) return { error: "Неверный пароль" }
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET!, { expiresIn: "7d" })
  const cookieStore = await cookies()
  const isProd = process.env.NODE_ENV === "production"
  cookieStore.set("auth_token", token, {
    httpOnly: true,
    path: "/",
    secure: isProd,
    sameSite: "lax",
  })
  redirect("/admin")
}

export async function signUp(prevState: any, formData: FormData) {
  const email = formData.get("email")?.toString()
  const password = formData.get("password")?.toString()
  if (!email || !password) return { error: "Требуются email и пароль" }
  const { rows: exists } = await db.query("SELECT 1 FROM users WHERE email = $1", [email])
  if (exists.length) return { error: "Пользователь уже существует" }
  const hash = await bcrypt.hash(password, 10)
  const username = email.split("@")[0]
  await db.query("INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, 'admin')", [username, email, hash])
  return { success: "Аккаунт создан. Теперь вы можете войти." }
}

export async function signOut() {
  const cookieStore = await cookies()
  cookieStore.set("auth_token", "", { httpOnly: true, path: "/", maxAge: 0 })
  redirect("/auth/login")
}

export async function getUserProfile(): Promise<UserProfile | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth_token")?.value
  if (!token) return null
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as any
    const { rows } = await db.query("SELECT * FROM users WHERE id = $1", [payload.id])
    return rows[0] as UserProfile
  } catch {
    return null
  }
}

export async function updateUserProfile(formData: FormData) {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth_token")?.value
  if (!token) return
  let payload: any
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET!)
  } catch {
    return
  }
  const update: any = {}
  for (const key of ["display_name", "title", "bio", "email", "phone", "location"]) {
    if (formData.has(key)) update[key] = formData.get(key)
  }
  const fields = Object.keys(update)
  if (!fields.length) return
  const values = fields.map((k) => update[k])
  const set = fields.map((k, i) => `${k} = $${i + 1}`).join(", ")
  await db.query(`UPDATE users SET ${set} WHERE id = $${fields.length + 1}`, [...values, payload.id])
}

export async function submitContactForm(prevState: any, formData: FormData) {
  const name = formData.get("name")?.toString()
  const email = formData.get("email")?.toString()
  const subject = formData.get("subject")?.toString() || null
  const message = formData.get("message")?.toString()
  if (!name || !email || !message) return { error: "Имя, email и сообщение обязательны" }
  await db.query(
    `INSERT INTO contact_messages (name, email, subject, message) VALUES ($1, $2, $3, $4)`,
    [name, email, subject, message]
  )
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.MAIL_TO,
      subject: `Форма связи: ${subject || "Без темы"}`,
      text: `Имя: ${name}\nEmail: ${email}\nТема: ${subject}\nСообщение: ${message}`,
      html: `<b>Имя:</b> ${name}<br/><b>Email:</b> ${email}<br/><b>Тема:</b> ${subject}<br/><b>Сообщение:</b><br/>${message}`,
    })
  } catch (mailError) {
    console.error("Mail send error:", mailError)
  }
  return { success: "Сообщение успешно отправлено! Я свяжусь с вами в ближайшее время." }
}

export async function createProject(formData: FormData) {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth_token")?.value
  if (!token) return
  let payload: any
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET!)
  } catch {
    return
  }
  const insert: any = {}
  for (const key of [
    "title",
    "slug",
    "description",
    "content",
    "main_image_url",
    "category_id",
    "project_url",
  ]) {
    if (formData.has(key)) insert[key] = formData.get(key)
  }

  // Normalize slug
  const rawTitle = (insert.title as string | undefined) ?? ""
  const rawSlug = (insert.slug as string | undefined) ?? rawTitle
  insert.slug = slugify(rawSlug)

  // Parse technologies (comma separated to text[])
  const technologiesRaw = formData.get("technologies")?.toString()
  if (technologiesRaw) {
    insert.technologies = technologiesRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  }

  // Null out empty optional fields
  if (insert.category_id === "") insert.category_id = null
  if (insert.project_url === "") insert.project_url = null

  const fields = Object.keys(insert)
  if (!fields.length) return
  const values = fields.map((k) => insert[k])
  const cols = fields.join(", ")
  const params = fields.map((_, i) => `$${i + 1}`).join(", ")
  await db.query(`INSERT INTO projects (${cols}) VALUES (${params})`, values)
}

export async function updateProject(formData: FormData) {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth_token")?.value
  if (!token) return
  let payload: any
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET!)
  } catch {
    return
  }
  const id = formData.get("id")?.toString()
  if (!id) return

  const update: any = {}
  for (const key of [
    "title",
    "slug",
    "description",
    "content",
    "main_image_url",
    "category_id",
    "project_url",
    "is_featured",
    "is_published",
  ]) {
    if (formData.has(key)) update[key] = formData.get(key)
  }

  // Normalize booleans
  if (typeof update.is_featured !== "undefined") update.is_featured = update.is_featured ? true : false
  if (typeof update.is_published !== "undefined") update.is_published = update.is_published ? true : false

  // Normalize slug
  if (update.slug || update.title) {
    const rawTitle = (update.title as string | undefined) ?? ""
    const rawSlug = (update.slug as string | undefined) ?? rawTitle
    update.slug = slugify(rawSlug)
  }

  // Parse technologies
  const technologiesRaw = formData.get("technologies")?.toString()
  if (technologiesRaw !== undefined) {
    if (technologiesRaw === "") {
      update.technologies = []
    } else {
      update.technologies = technologiesRaw.split(",").map((s) => s.trim()).filter(Boolean)
    }
  }

  if (update.category_id === "") update.category_id = null
  if (update.project_url === "") update.project_url = null

  const fields = Object.keys(update)
  if (!fields.length) return
  const set = fields.map((k, i) => `${k} = $${i + 1}`).join(", ")
  const values = fields.map((k) => update[k])
  await db.query(`UPDATE projects SET ${set} WHERE id = $${fields.length + 1}`, [...values, id])
}

export async function createCategory(formData: FormData) {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth_token")?.value
  if (!token) return
  try {
    jwt.verify(token, process.env.JWT_SECRET!)
  } catch {
    return
  }
  const name = formData.get("name")?.toString() || ""
  let slug = formData.get("slug")?.toString() || name
  const description = formData.get("description")?.toString() || null
  slug = slugify(slug)
  await db.query(
    `INSERT INTO categories (name, slug, description) VALUES ($1, $2, $3) ON CONFLICT (slug) DO NOTHING`,
    [name, slug, description]
  )
}

export async function updateCategory(formData: FormData) {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth_token")?.value
  if (!token) return
  try {
    jwt.verify(token, process.env.JWT_SECRET!)
  } catch {
    return
  }
  const id = formData.get("id")?.toString()
  if (!id) return
  const update: any = {}
  for (const key of ["name", "slug", "description"]) {
    if (formData.has(key)) update[key] = formData.get(key)
  }
  if (update.slug || update.name) {
    const raw = (update.slug as string | undefined) ?? (update.name as string | undefined) ?? ""
    update.slug = slugify(raw)
  }
  const fields = Object.keys(update)
  if (!fields.length) return
  const set = fields.map((k, i) => `${k} = $${i + 1}`).join(", ")
  const values = fields.map((k) => update[k])
  await db.query(`UPDATE categories SET ${set} WHERE id = $${fields.length + 1}`, [...values, id])
}

