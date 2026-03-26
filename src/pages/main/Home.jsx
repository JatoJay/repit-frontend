import { useState } from 'react'
import { MainLayout } from '../../components/layout'
import { MessageCircle, Heart, MoreHorizontal, Play, Search, ChevronDown, Share2, Bookmark, EyeOff } from 'lucide-react'

const posts = [
  {
    id: 1,
    organization: 'Central Bank of Nigeria',
    handle: '@cbnnigeria',
    avatar: '/cbn-logo.png',
    time: '16mins ago',
    content: 'Empowering Communities, Driving Progress 🚀\n\nOur Focus Areas:\n✔️ Enhancing Infrastructure Development\n✔️ Supporting Small Businesses & Entrepreneurs\n✔️ Promoting Quality Education & Skills Training\n✔️ Ensuring Access...',
    comments: '21k',
    likes: '100',
    type: 'text'
  },
  {
    id: 2,
    organization: 'Federal Inland Revenue',
    handle: '@firs',
    avatar: '/firs-logo.png',
    time: '16mins ago',
    content: '',
    comments: '21k',
    likes: '100',
    type: 'video',
    thumbnail: '/video-thumbnail.jpg'
  },
  {
    id: 3,
    organization: 'Nigerian National Petroleum Company',
    handle: '@nnpc',
    avatar: '/nnpc-logo.png',
    time: '16mins ago',
    content: 'Empowering Communities, Driving Progress 🚀\n\nOur Focus Areas:\n✔️ Enhancing Infrastructure Development\n✔️ Supporting Small Businesses & Entrepreneurs\n✔️ Promoting Quality Education & Skills Training\n✔️ Ensuring Access...',
    comments: '21k',
    likes: '100',
    type: 'text'
  }
]

function PostCard({ post }) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 relative">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            <span className="text-xs font-bold text-gray-500">{post.organization.slice(0, 3)}</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{post.organization}</h4>
            <p className="text-sm text-gray-500">{post.handle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">{post.time}</span>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <MoreHorizontal className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {showMenu && (
          <div className="absolute right-4 top-16 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-10">
            <button className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 w-full">
              <Share2 className="w-4 h-4" /> Share
            </button>
            <button className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 w-full">
              <Bookmark className="w-4 h-4" /> Bookmark
            </button>
            <button className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 w-full">
              <EyeOff className="w-4 h-4" /> Not Interested
            </button>
          </div>
        )}
      </div>

      {post.type === 'video' ? (
        <div className="relative rounded-lg overflow-hidden bg-gray-200 aspect-video mb-4">
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
              <Play className="w-8 h-8 text-gray-900 ml-1" />
            </button>
          </div>
        </div>
      ) : (
        <p className="text-gray-700 mb-4 whitespace-pre-line">
          {post.content}
          <button className="text-primary ml-1">View more</button>
        </p>
      )}

      <div className="flex items-center gap-6">
        <button className="flex items-center gap-2 text-gray-500 hover:text-primary">
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm">{post.comments}</span>
        </button>
        <button className="flex items-center gap-2 text-gray-500 hover:text-primary">
          <Heart className="w-5 h-5" />
          <span className="text-sm">{post.likes}</span>
        </button>
      </div>
    </div>
  )
}

export function Home() {
  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900 mb-4">
          Hi Ibrahim - See whats happening here 🚀
        </h1>

        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm">
              All post <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <div className="relative">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm">
              Category <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 relative ml-auto max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for posts"
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
        {posts.map((post) => (
          <PostCard key={`dup-${post.id}`} post={{ ...post, id: post.id + 10 }} />
        ))}
      </div>
    </MainLayout>
  )
}
