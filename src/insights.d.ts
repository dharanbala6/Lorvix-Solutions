declare module 'virtual:insights' {
  export interface Guide {
    title: string; seoTitle: string; description: string; excerpt: string; slug: string; url: string
    published: string; modified: string; category: string; author: string; tags: string[]
    cover: string; thumbnail?: string; medium?: string; alt: string; sources: [string,string][]; minutes: number; html?: string
    toc: {id:string; text:string}[]; related: string[]; services: string[]
  }
  const articles: Guide[]
  export default articles
}
