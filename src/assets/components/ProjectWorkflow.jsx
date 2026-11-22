export default function ProjectWorkflow({ project, compact = false }) {
  return (
    <figure className={`workflow ${compact ? 'workflow-compact' : ''}`}>
      <figcaption>{compact ? 'The workflow' : 'Workflow overview'}</figcaption>
      <ol className="workflow-stages">
        {project.workflow.map((stage, index) => (
          <li key={stage.title} style={{ '--stage-index': index }}>
            <span className="workflow-connector" aria-hidden="true" />
            <span className="workflow-node"><strong>{stage.title}</strong><span>{stage.text}</span></span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
