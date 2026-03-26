import { MainLayout } from '../../components/layout'
import { Search, SlidersHorizontal, Calendar, ArrowRight } from 'lucide-react'
import { Button } from '../../components/ui'

const articles = [
  {
    id: 1,
    title: 'How to make money in 2025',
    image: '/news-1.jpg',
    excerpt: 'Leverage emerging technologies, build valuable skills, and identify market trends to create innovative solutions, invest wisely, or monetize your expertise in 2025...'
  },
  {
    id: 2,
    title: 'How to make money in 2025',
    image: '/news-2.jpg',
    excerpt: 'Leverage emerging technologies, build valuable skills, and identify market trends to create innovative solutions, invest wisely, or monetize your expertise in 2025...'
  },
  {
    id: 3,
    title: 'How to make money in 2025',
    image: '/news-3.jpg',
    excerpt: 'Leverage emerging technologies, build valuable skills, and identify market trends to create innovative solutions, invest wisely, or monetize your expertise in 2025...'
  },
  {
    id: 4,
    title: 'How to make money in 2025',
    image: '/news-4.jpg',
    excerpt: 'Leverage emerging technologies, build valuable skills, and identify market trends to create innovative solutions, invest wisely, or monetize your expertise in 2025...'
  }
]

function ArticleCard({ article }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="aspect-video bg-gradient-to-br from-pink-100 to-purple-100 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl">💰</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 mb-2">{article.title}</h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-3">{article.excerpt}</p>
        <button className="flex items-center gap-2 text-gray-600 hover:text-primary text-sm font-medium">
          Read More <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export function News() {
  return (
    <MainLayout>
      <div className="flex gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for latest happenings"
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
          <SlidersHorizontal className="w-5 h-5" />
          Recent
        </button>
        <button className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
          <Calendar className="w-5 h-5" />
          10 - Nov. - 2024
        </button>
        <Button>Search</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
        {articles.map((article) => (
          <ArticleCard key={`dup-${article.id}`} article={{ ...article, id: article.id + 10 }} />
        ))}
      </div>
    </MainLayout>
  )
}
