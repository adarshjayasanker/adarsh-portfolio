import { useParams } from 'react-router'

function ProjectDetails() {
  const { slug } = useParams()

  return (
    <section className="mx-auto max-w-300 px-5 py-24 md:px-8">
      <h1 className="text-4xl font-bold text-slate-950">
        Under Development
      </h1>

      <p className="mt-4 text-slate-600">
        Requested project: {slug}
      </p>
    </section>
  )
}

export default ProjectDetails