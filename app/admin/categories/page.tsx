import type { Category } from "@/lib/types"
import { db } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2 } from "lucide-react"

async function getCategories(): Promise<Category[]> {
  const { rows } = await db.query("SELECT * FROM categories ORDER BY name ASC")
  return rows
}

async function getCategoryProjectCounts() {
  const { rows } = await db.query(
    `SELECT category_id, COUNT(*) as count FROM projects GROUP BY category_id`
  )
  const map: Record<string, number> = {}
  for (const row of rows) {
    if (row.category_id) map[row.category_id] = Number(row.count)
  }
  return map
}

export default async function AdminCategoriesPage() {
  const [categories, projectCounts] = await Promise.all([getCategories(), getCategoryProjectCounts()])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-100">Categories</h1>
          <p className="text-zinc-400 mt-2">Organize your portfolio projects</p>
        </div>
        <Button asChild className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
          <a href="/admin/categories/new">
            <Plus className="h-4 w-4 mr-2" />
            New Category
          </a>
        </Button>
      </div>

      {/* Categories List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Card key={category.id} className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-zinc-100">{category.name}</CardTitle>
                <Badge variant="secondary">{projectCounts[category.id] || 0} projects</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-zinc-400">{category.description || "No description"}</p>
                <div className="flex items-center gap-2">
                  <Button asChild size="sm" variant="outline" className="flex-1 bg-transparent">
                    <a href={`/admin/categories/${category.id}/edit`}>
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </a>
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

      {categories.length === 0 && (
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="text-center py-12">
            <h3 className="text-lg font-semibold text-zinc-100 mb-2">No categories yet</h3>
            <p className="text-zinc-400 mb-4">Create categories to organize your projects</p>
            <Button asChild className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
              <a href="/admin/categories/new">
                <Plus className="h-4 w-4 mr-2" />
                Create Category
              </a>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
