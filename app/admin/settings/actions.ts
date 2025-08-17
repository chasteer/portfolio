"use server"
import { revalidatePath } from "next/cache"
import { updateUserProfile } from "@/app/lib/actions-server"

export async function saveProfileAction(formData: FormData) {
  await updateUserProfile(formData)
  revalidatePath("/admin/settings")
}
