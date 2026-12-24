import type { Project } from '../data/portfolio'

type ArtworkPreviewProps = {
  project: Project
}

export function ArtworkPreview({ project }: ArtworkPreviewProps) {
  const visualCount = project.images.length

  return (
    <div className="artwork-frame artwork-card">
      <img src={project.cover} alt={`${project.name} cover`} />
      {visualCount > 1 ? (
        <span className="visual-count">{visualCount} visuals</span>
      ) : null}
    </div>
  )
}
