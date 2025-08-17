import { db } from "@/lib/db"
import type { Project, Category } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { updateProject } from "@/app/lib/actions-server"

async function getProjectById(id: string): Promise<Project | null> {
  const { rows } = await db.query(
    `SELECT p.*, c.id as category_id, c.name as category_name
     FROM projects p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.id = $1`,
    [id]
  )
  return rows[0] || null
}

async function getCategories(): Promise<Category[]> {
  const { rows } = await db.query("SELECT * FROM categories ORDER BY name ASC")
  return rows
}

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  const [project, categories] = await Promise.all([getProjectById(params.id), getCategories()])
  if (!project) return null

  return (
    <div className="max-w-3xl mx-auto py-8">
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-zinc-100">Edit Project</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateProject} className="space-y-4">
            <input type="hidden" name="id" value={project.id} />

            <div className="space-y-2">
              <Label htmlFor="title" className="text-zinc-300">Title</Label>
              <Input id="title" name="title" defaultValue={project.title} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug" className="text-zinc-300">Slug</Label>
              <Input id="slug" name="slug" defaultValue={project.slug} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-zinc-300">Description</Label>
              <Textarea id="description" name="description" rows={3} defaultValue={project.description || ''} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content" className="text-zinc-300">Content</Label>
              <Textarea id="content" name="content" rows={6} defaultValue={project.content || ''} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="project_url" className="text-zinc-300">Project URL</Label>
              <Input id="project_url" name="project_url" defaultValue={project.project_url || ''} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category_id" className="text-zinc-300">Category</Label>
              <select id="category_id" name="category_id" defaultValue={project.category_id || ''} className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 rounded-md px-3 py-2">
                <option value="">— None —</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="technologies" className="text-zinc-300">Technologies (comma‑separated)</Label>
              <Input id="technologies" name="technologies" defaultValue={(project.technologies || []).join(', ')} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>

            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2 text-zinc-300">
                <input type="checkbox" name="is_featured" defaultChecked={project.is_featured} />
                Featured
              </label>
              <label className="inline-flex items-center gap-2 text-zinc-300">
                <input type="checkbox" name="is_published" defaultChecked={project.is_published} />
                Published
              </label>
            </div>

            <Button className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">Save Changes</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


