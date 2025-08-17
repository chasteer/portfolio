"use server"
import { revalidatePath } from "next/cache"
import { createProject } from "@/app/lib/actions-server"
import fs from "fs"
import path from "path"

export async function createProjectAction(formData: FormData) {
  // Обработка файла изображения
  const file = formData.get("main_image_file") as File | null
  let main_image_url = formData.get("main_image_url")?.toString() || ""
  if (file && file.size > 0) {
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const ext = file.name.split(".").pop() || "jpg"
    const fileName = `project_${Date.now()}.${ext}`
    const uploadPath = path.join(process.cwd(), "public", "uploads", fileName)
    fs.mkdirSync(path.dirname(uploadPath), { recursive: true })
    fs.writeFileSync(uploadPath, buffer)
    main_image_url = `/uploads/${fileName}`
    formData.set("main_image_url", main_image_url)
  }
  await createProject(formData)
  revalidatePath("/admin/projects")
}


