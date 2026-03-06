// 'use client'

// import { Github } from 'lucide-react'

// interface ProjectsProps {
//   translations: Record<string, any>
// }

// export default function Projects({ translations }: ProjectsProps) {
//   const t = translations.projects

//   const projects = [
//     {
//       id: 1,
//       title: t.project1.name,
//       description: t.project1.description,
//       technologies: ['React', 'Next.js', 'Tailwind', 'JavaScript'],
//       github: 'https://github.com/davlat-26',
//     },
//     {
//       id: 2,
//       title: t.project3.name,
//       description: t.project3.description,
//       technologies: ['React', 'API', 'JavaScript'],
//       github: 'https://github.com/davlat-26',
//     },
//     {
//       id: 3,
//       title: t.project4.name,
//       description: t.project4.description,
//       technologies: ['React', 'SASS', 'JavaScript'],
//       github: 'https://github.com/davlat-26',
//     },
//     {
//       id: 4,
//       title: t.project3.name,
//       description: t.project3.description,
//       technologies: ['Next.js', 'Portfolio', 'TypeScript'],
//       github: 'https://github.com/davlat-26',
//     },
//     {
//       id: 5,
//       title: 'Social App',
//       description: 'Real-time social platform with messaging at notifications.',
//       technologies: ['React', 'Socket.io', 'Node.js'],
//       github: 'https://github.com/davlat-26',
//     },
//     {
//       id: 6,
//       title: 'Design System',
//       description: 'Reusable components library with Tailwind CSS integration.',
//       technologies: ['React', 'Storybook', 'Tailwind'],
//       github: 'https://github.com/davlat-26',
//     },
//   ]

//   return (
//     <section id="projects" className="py-12 sm:py-20 px-4 bg-card/5">
//       <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
//         {/* Section Title */}
//         <div className="space-y-2 sm:space-y-4 text-center animate-fade-in-up">
//         <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
//             {t.title} <span className="text-primary"></span>
//           </h2>
//           <p className="text-muted-foreground text-xs sm:text-sm md:text-lg max-w-2xl mx-auto">
//             {t.subtitle}
//           </p>
//         </div>

//         {/* Projects Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
//           {projects.map((project, index) => {
//             const isLast = index === projects.length - 1 && projects.length % 2 !== 0
//             return (
//             <div
//               key={project.id}
//               className={`animate-fade-in-up bg-card border border-border rounded-lg sm:rounded-xl overflow-hidden hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 flex flex-col backdrop-blur-sm ${
//                 isLast ? 'md:col-start-1' : ''
//               }`}
//               style={{ animationDelay: `${index * 100}ms` }}
//             >
//               {/* Project Header */}
//               <div className="bg-primary/5 p-4 sm:p-6 space-y-2 border-b border-border">
//                 <h3 className="text-base sm:text-lg font-bold text-foreground line-clamp-2">{project.title}</h3>
//               </div>

//               {/* Project Content */}
//               <div className="p-4 sm:p-6 flex-1 space-y-3 sm:space-y-4 flex flex-col">
//                 <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
//                   {project.description}
//                 </p>

//                 {/* Technologies */}
//                 <div className="space-y-2 sm:space-y-3 mt-auto">
//                   <div className="flex flex-wrap gap-1 sm:gap-2">
//                     {project.technologies.map((tech, index) => (
//                       <span
//                         key={index}
//                         className="text-xs px-2 sm:px-3 py-1 bg-primary/15 text-primary rounded-full font-medium hover:bg-primary/25 transition-colors"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>
//                 </div>

//                 {/* GitHub Link */}
//                 <div className="pt-4 border-t border-border/50">
//                   <a
//                     href={project.github}
//                     className="w-full flex items-center justify-center gap-2 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all duration-200 text-sm font-medium hover:shadow-lg"
//                   >
//                     <Github className="w-4 h-4" />
//                     {t.viewCode}
//                   </a>
//                 </div>
//               </div>
//             </div>
//             )
//           })}
//         </div>

//         {/* View More CTA */}
//         {/* <div className="text-center pt-8 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
//           <a
//             href="https://github.com/davlat-26"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:translate-y-[-2px] hover:shadow-lg"
//           >
//             <Github className="w-5 h-5" />
//             View GitHub Profile
//           </a>
//         </div> */}
//       </div>
//     </section>
//   )
// }


'use client'

interface ProjectsProps {
  translations: Record<string, any>
}

export default function Projects({ translations }: ProjectsProps) {
  return null
}