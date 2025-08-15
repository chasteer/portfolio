import { createClient } from "@/lib/supabase/server"
import type { Project } from "@/lib/types"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Calendar, User } from "lucide-react"
import { Button } from "@/components/ui/button"

async function getProject(slug: string): Promise<Project | null> {
  const supabase = createClient()

  const { data: project, error } = await supabase
    .from("projects")
    .select(`
      *,
      category:categories(*)
    `)
    .eq("slug", slug)
    .eq("is_published", true)
    .single()

  if (error) {
    console.error("Error fetching project:", error)
    return null
  }

  return project
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await getProject(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="pt-20">
      {/* Back Navigation */}
      <div className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <Button asChild variant="ghost" className="text-zinc-400 hover:text-zinc-100">
            <Link href="/portfolio">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
        </div>
      </div>

      {/* Project Header */}
      <section className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-medium text-zinc-500 uppercase tracking-wider">
                  {project.category?.name}
                </span>
                {project.is_featured && (
                  <span className="bg-zinc-100 text-zinc-950 text-xs font-medium px-2 py-1 rounded">Featured</span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-light text-zinc-100 mb-6">{project.title}</h1>
              <p className="text-lg text-zinc-400 leading-relaxed mb-8">{project.description}</p>

              {/* Project Details */}
              <div className="space-y-4 mb-8">
                {project.client_name && (
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4 text-zinc-500" />
                    <span className="text-zinc-300">Client: {project.client_name}</span>
                  </div>
                )}
                {project.project_date && (
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-zinc-500" />
                    <span className="text-zinc-300">
                      {new Date(project.project_date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                      })}
                    </span>
                  </div>
                )}
              </div>

              {/* Technologies */}
              {project.technologies && project.technologies.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-sm font-medium text-zinc-300 mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="text-sm px-3 py-1 bg-zinc-800 text-zinc-300 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Project Link */}
              {project.project_url && (
                <Button asChild className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
                  <a href={project.project_url} target="_blank" rel="noopener noreferrer">
                    View Live Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>

            {/* Main Image */}
            <div className="aspect-[4/3] relative overflow-hidden rounded-lg">
              <Image
                src={
                  project.main_image_url ||
                  `/placeholder.svg?height=600&width=800&query=${encodeURIComponent(project.title)}`
                }
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Content */}
      {project.content && (
        <section className="px-6 py-12 bg-zinc-900">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-invert prose-lg max-w-none">
              <div className="whitespace-pre-wrap text-zinc-300 leading-relaxed">{project.content}</div>
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {project.gallery_images && project.gallery_images.length > 0 && (
        <section className="px-6 py-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-light text-zinc-100 mb-8 text-center">Project Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.gallery_images.map((imageUrl, index) => (
                <div key={index} className="aspect-[4/3] relative overflow-hidden rounded-lg">
                  <Image
                    src={imageUrl || "/placeholder.svg"}
                    alt={`${project.title} - Image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
