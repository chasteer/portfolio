"use client"
import { useEffect, useState } from "react"
import { createProjectAction } from "./actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function NewProjectPage() {
  const [preview, setPreview] = useState<string | null>(null)
  const [categories, setCategories] = useState<Array<{ id: string; name: string }>>([])

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => setPreview(ev.target?.result as string)
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }
  }

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => setCategories(data.categories || []))
      .catch(() => setCategories([]))
  }, [])

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-zinc-100">Add New Project</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createProjectAction} className="space-y-4" encType="multipart/form-data">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-zinc-300">Title</Label>
              <Input id="title" name="title" required className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug" className="text-zinc-300">Slug</Label>
              <Input id="slug" name="slug" required className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-zinc-300">Description</Label>
              <Textarea id="description" name="description" rows={3} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content" className="text-zinc-300">Content</Label>
              <Textarea id="content" name="content" rows={6} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="project_url" className="text-zinc-300">Project URL</Label>
              <Input id="project_url" name="project_url" placeholder="https://example.com" className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category_id" className="text-zinc-300">Category</Label>
              <select id="category_id" name="category_id" className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 rounded-md px-3 py-2">
                <option value="">— None —</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="technologies" className="text-zinc-300">Technologies (comma‑separated)</Label>
              <Input id="technologies" name="technologies" placeholder="Figma, Next.js, React" className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="main_image_file" className="text-zinc-300">Main Image</Label>
              <Input id="main_image_file" name="main_image_file" type="file" accept="image/*" className="bg-zinc-800 border-zinc-700 text-zinc-100" onChange={handleFileChange} />
              {preview && (
                <img src={preview} alt="Preview" className="mt-2 rounded-lg max-h-64 border border-zinc-700" />
              )}
            </div>

            <Button className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">Create Project</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
