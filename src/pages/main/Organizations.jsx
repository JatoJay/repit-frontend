import { MainLayout } from '../../components/layout'
import { Search, SlidersHorizontal, ArrowDownUp } from 'lucide-react'
import { Button } from '../../components/ui'

const organizations = [
  {
    id: 1,
    name: 'Central Bank of Nigeria',
    logo: '/cbn-logo.png',
    description: 'The Governor of the Central Bank of Nigeria (CBN), Mr. Olayemi Cardoso, says that financial inclusion has the potential to unlock significant economic growth, ...'
  },
  {
    id: 2,
    name: 'Central Bank of Nigeria',
    logo: '/cbn-logo.png',
    description: 'The Governor of the Central Bank of Nigeria (CBN), Mr. Olayemi Cardoso, says that financial inclusion has the potential to unlock significant economic growth, ...'
  },
  {
    id: 3,
    name: 'Central Bank of Nigeria',
    logo: '/cbn-logo.png',
    description: 'The Governor of the Central Bank of Nigeria (CBN), Mr. Olayemi Cardoso, says that financial inclusion has the potential to unlock significant economic growth, ...'
  },
  {
    id: 4,
    name: 'Central Bank of Nigeria',
    logo: '/cbn-logo.png',
    description: 'The Governor of the Central Bank of Nigeria (CBN), Mr. Olayemi Cardoso, says that financial inclusion has the potential to unlock significant economic growth, ...'
  }
]

function OrganizationCard({ org }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
      <div className="w-20 h-20 rounded-full bg-gray-100 mx-auto mb-4 flex items-center justify-center">
        <span className="text-sm font-bold text-gray-500">{org.name.slice(0, 3)}</span>
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{org.name}</h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-3">{org.description}</p>
      <Button variant="outline" size="sm" fullWidth>
        View
      </Button>
    </div>
  )
}

export function Organizations() {
  return (
    <MainLayout>
      <div className="flex gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for organization"
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
          <SlidersHorizontal className="w-5 h-5" />
          MDAs
        </button>
        <button className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
          <ArrowDownUp className="w-5 h-5" />
          Order
        </button>
        <Button>Search</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {organizations.map((org) => (
          <OrganizationCard key={org.id} org={org} />
        ))}
        {organizations.map((org) => (
          <OrganizationCard key={`dup-${org.id}`} org={{ ...org, id: org.id + 10 }} />
        ))}
      </div>
    </MainLayout>
  )
}
