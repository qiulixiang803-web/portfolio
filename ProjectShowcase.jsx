import React from 'react'

function demoLinks(project) {
  const links = []
  if (project.demoUrl) links.push({ label: project.demoLabel || '在线 Demo', url: project.demoUrl, primary: true })
  if (project.demoUrlWeb) links.push({ label: '网页端', url: project.demoUrlWeb })
  return links
}

function WorkCard({ project, index, onOpen }) {
  const demos = demoLinks(project)
  const github = /^https?:\/\//i.test(project.githubUrl || '') ? project.githubUrl.trim() : ''
  return <article className="workCard">
    <button type="button" className="workMedia" onClick={() => onOpen(project)} aria-label={'查看' + project.title + '详情'}>
      {project.image && <img src={project.image} alt={project.title + '项目封面'} loading="lazy" />}
      <span className="workNo">0{index + 1}</span>
      <span className="workZoom">查看详情 ↗</span>
    </button>
    <div className="workBody">
      <small className="workCategory">{project.category}</small>
      <h3>{project.title}</h3>
      <p>{project.subtitle}</p>
      <div className="workActions">
        {demos.map((demo, i) => <a key={demo.url} className={i === 0 ? 'workDemo' : 'workGithub'} href={demo.url} target="_blank" rel="noopener noreferrer">{demo.label} ↗</a>)}
        {github && <a className="workGithub" href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
        <button type="button" className="workMore" onClick={() => onOpen(project)}>详情</button>
      </div>
    </div>
  </article>
}

export default function ProjectShowcase({ projects, onOpen }) {
  return <div className="workGrid">
    {projects.map((project, index) => <WorkCard key={project.id} project={project} index={index} onOpen={onOpen} />)}
  </div>
}
