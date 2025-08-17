export const dynamic = "force-dynamic"

import type { Project, Category } from "@/lib/types"
import { db } from "@/lib/db"
import Link from "next/link"
import Image from "next/image"
import { ExternalLink } from "lucide-react"
import path from "path"

async function getProjects(categorySlug?: string): Promise<Project[]> {
  const { rows } = await db.query(
    `SELECT p.*, c.id as category_id, c.name as category_name, c.slug as category_slug, c.description as category_description, c.created_at as category_created_at, c.updated_at as category_updated_at
     FROM projects p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.is_published = true AND ($1::text IS NULL OR c.slug = $1)
     ORDER BY p.sort_order ASC`,
    [categorySlug ?? null]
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

async function getCategories(): Promise<Category[]> {
  const { rows } = await db.query("SELECT * FROM categories ORDER BY name ASC")
  return rows
}

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const selectedCategory = searchParams?.category
  const [projects, categories] = await Promise.all([getProjects(selectedCategory), getCategories()])

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light text-zinc-100 mb-6">Портфолио</h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Полная коллекция моих дизайн‑проектов в разных направлениях и отраслях
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/portfolio"
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                !selectedCategory
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              Все проекты
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/portfolio?category=${category.slug}`}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  selectedCategory === category.slug
                    ? "bg-zinc-100 text-zinc-950"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                }`}
              >
                {category.name}
              </Link>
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
                      src={project.main_image_url || "/placeholder.svg"}
                      alt={project.title}
                      width={400}
                      height={300}
                      className="object-cover rounded-lg"
                    />
                    {project.is_featured && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-zinc-100 text-zinc-950 text-xs font-medium px-2 py-1 rounded">
                          Избранное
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
                            +{project.technologies.length - 3} ещё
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
              <p className="text-zinc-400 text-lg">Проекты не найдены. Загляните позже!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
