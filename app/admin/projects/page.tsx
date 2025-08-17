import type { Project } from "@/lib/types"
import { db } from "@/lib/db"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Eye, Trash2, FolderOpen } from "lucide-react"
import path from "path"

async function getProjects(): Promise<Project[]> {
  const { rows } = await db.query(
    `SELECT p.*, c.id as category_id, c.name as category_name, c.slug as category_slug, c.description as category_description, c.created_at as category_created_at, c.updated_at as category_updated_at
     FROM projects p
     LEFT JOIN categories c ON p.category_id = c.id
     ORDER BY p.created_at DESC`
  )
  return rows.map((row) => ({
    ...row,
    category: row.category_id
      ? {
          id: row.category_id,
          name: row.category_name,
          slug: row.category_slug,
          description: row.category_description,
          created_at: row.category_created_at,
          updated_at: row.category_updated_at,
        }
      : undefined,
  }))
}

export default async function AdminProjectsPage() {
  const projects = await getProjects()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-100">Projects</h1>
          <p className="text-zinc-400 mt-2">Manage your portfolio projects</p>
        </div>
        <Button asChild className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
          <Link href="/admin/projects/new">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Link>
        </Button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="bg-zinc-900 border-zinc-800">
            <CardHeader className="p-0">
              <div className="aspect-[4/3] relative overflow-hidden rounded-t-lg">
                <Image
                  src={project.main_image_url || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-1">
                  {project.is_featured && <Badge className="bg-yellow-500 text-yellow-950">Featured</Badge>}
                  {!project.is_published && <Badge variant="secondary">Draft</Badge>}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-zinc-100 line-clamp-1">{project.title}</h3>
                  <p className="text-sm text-zinc-400 line-clamp-2">{project.description}</p>
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {project.category?.name || "Uncategorized"}
                  </Badge>
                  <span className="text-xs text-zinc-500">{new Date(project.created_at).toLocaleDateString()}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button asChild size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Link href={`/portfolio/${project.slug}`} target="_blank">
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Link href={`/admin/projects/${project.id}/edit`}>
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Link>
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-400 hover:text-red-300 bg-transparent">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="text-center py-12">
            <FolderOpen className="h-12 w-12 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-zinc-100 mb-2">No projects yet</h3>
            <p className="text-zinc-400 mb-4">Create your first project to get started</p>
            <Button asChild className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
              <Link href="/admin/projects/new">
                <Plus className="h-4 w-4 mr-2" />
                Create Project
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
