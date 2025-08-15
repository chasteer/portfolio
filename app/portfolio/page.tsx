import { createClient } from "@/lib/supabase/server"
import type { Project, Category } from "@/lib/types"
import Link from "next/link"
import Image from "next/image"
import { ExternalLink } from "lucide-react"

async function getProjects(): Promise<Project[]> {
  const supabase = createClient()

  const { data: projects, error } = await supabase
    .from("projects")
    .select(`
      *,
      category:categories(*)
    `)
    .eq("is_published", true)
    .order("sort_order", { ascending: true })

  if (error) {
    console.error("Error fetching projects:", error)
    return []
  }

  return projects || []
}

async function getCategories(): Promise<Category[]> {
  const supabase = createClient()

  const { data: categories, error } = await supabase.from("categories").select("*").order("name", { ascending: true })

  if (error) {
    console.error("Error fetching categories:", error)
    return []
  }

  return categories || []
}

export default async function PortfolioPage() {
  const [projects, categories] = await Promise.all([getProjects(), getCategories()])

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light text-zinc-100 mb-6">Portfolio</h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            A comprehensive collection of my design work across various disciplines and industries
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-4 py-2 text-sm font-medium bg-zinc-100 text-zinc-950 rounded-full">
              All Projects
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-full transition-colors"
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link key={project.id} href={`/portfolio/${project.slug}`} className="group block">
                <div className="bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={
                        project.main_image_url ||
                        `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(project.title)}`
                      }
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {project.is_featured && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-zinc-100 text-zinc-950 text-xs font-medium px-2 py-1 rounded">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                        {project.category?.name}
                      </span>
                      {project.project_url && <ExternalLink className="h-3 w-3 text-zinc-500" />}
                    </div>
                    <h3 className="text-xl font-semibold text-zinc-100 mb-2 group-hover:text-zinc-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-4">{project.description}</p>
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="text-xs px-2 py-1 text-zinc-500">
                            +{project.technologies.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {projects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-zinc-400 text-lg">No projects found. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
