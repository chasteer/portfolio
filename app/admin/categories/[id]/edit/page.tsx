import { db } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { updateCategory } from "@/app/lib/actions-server"

async function getCategory(id: string) {
  const { rows } = await db.query("SELECT * FROM categories WHERE id = $1", [id])
  return rows[0] || null
}

export default async function EditCategoryPage({ params }: { params: { id: string } }) {
  const category = await getCategory(params.id)
  if (!category) return null
  return (
    <div className="max-w-xl mx-auto py-8">
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-zinc-100">Edit Category</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateCategory} className="space-y-4">
            <input type="hidden" name="id" value={category.id} />
            <div className="space-y-2">
              <Label htmlFor="name" className="text-zinc-300">Name</Label>
              <Input id="name" name="name" defaultValue={category.name} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug" className="text-zinc-300">Slug</Label>
              <Input id="slug" name="slug" defaultValue={category.slug} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-zinc-300">Description</Label>
              <Textarea id="description" name="description" rows={4} defaultValue={category.description || ''} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>
            <Button className="bg-zinc-100 text-zinc-950 hover:bg-зinc-200">Save</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


