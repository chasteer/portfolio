import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createCategory } from "@/app/lib/actions-server"

export default function NewCategoryPage() {
  return (
    <div className="max-w-xl mx-auto py-8">
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-zinc-100">New Category</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createCategory} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-zinc-300">Name</Label>
              <Input id="name" name="name" required className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug" className="text-zinc-300">Slug</Label>
              <Input id="slug" name="slug" placeholder="auto from name" className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description" className="text-zinc-300">Description</Label>
              <Textarea id="description" name="description" rows={4} className="bg-zinc-800 border-zinc-700 text-zinc-100" />
            </div>
            <Button className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">Create</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


