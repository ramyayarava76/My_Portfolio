export interface Project {
  title: string
  description: string
  tech: string[]
  liveLink: string
  githubLink: string
  image?: string
}

export interface Skill {
  name: string
  category: 'Frontend' | 'Backend' | 'Tools & Others'
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}
