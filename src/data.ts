export const profile = {
  name: 'Bishwash',
  role: 'Developer & CS student',
  location: 'Kathmandu, Nepal',
  school: 'Softwarica College',
  email: 'khadkabishwash249@gmail.com',
  availability: 'Open to internships and freelance',
  github: 'https://github.com/w1gglewkshop',
  linkedin: 'https://www.linkedin.com/in/bishwash-khadka-7a7bab319/',
  tryhackme: 'https://tryhackme.com/p/w1ggleong',
  cv: '/Bishwash_Khadka_CV.docx',
}

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'lab', label: 'Lab' },
  { id: 'contact', label: 'Contact' },
] as const

export const projects = [
  {
    year: '2026',
    title: 'Packet Map',
    blurb:
      'A lab companion that turns Cisco Packet Tracer topologies into readable diagrams and notes — built while studying networks.',
    tags: ['React', 'TypeScript', 'SVG'],
    href: '#contact',
  },
  {
    year: '2025',
    title: 'Campus Exchange',
    blurb:
      'A small marketplace for students to list books, notes, and gear. Search, filters, and a clean posting flow.',
    tags: ['React', 'Node', 'SQLite'],
    href: '#contact',
  },
  {
    year: '2025',
    title: 'Dockyard',
    blurb:
      'Local Docker recipes and a dashboard for spinning up common stacks without memorizing every compose flag.',
    tags: ['Docker', 'Python', 'CLI'],
    href: '#contact',
  },
  {
    year: '2024',
    title: 'Focus Board',
    blurb:
      'A minimal task board with keyboard shortcuts, local persistence, and a layout that stays out of the way.',
    tags: ['React', 'CSS'],
    href: '#contact',
  },
]

export const skills = {
  Languages: ['TypeScript', 'JavaScript', 'Python', 'C', 'SQL'],
  Frontend: ['React', 'Vite', 'HTML', 'CSS'],
  Systems: ['Linux', 'Docker', 'Git', 'Networking'],
  Currently: ['Systems design', 'Backend APIs', 'UI craft'],
}

export const about = [
  'I study computing at Softwarica College and spend most of my time turning messy ideas into software that actually ships.',
  'I like the overlap of networks, interfaces, and tooling — the parts of a system you can feel when they are designed well.',
  'When I am not in a lab or an editor, I am usually reverse-engineering how a product was put together so I can steal the good bits.',
]
