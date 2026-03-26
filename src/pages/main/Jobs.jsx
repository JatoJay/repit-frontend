import { useState } from 'react'
import { MainLayout } from '../../components/layout'
import { Search, MapPin, Calendar, ChevronDown, X } from 'lucide-react'
import { Checkbox, Button } from '../../components/ui'

const jobs = [
  {
    id: 1,
    title: 'Office Assistant',
    company: 'CBN',
    logo: '/cbn-logo.png',
    type: 'Full-time',
    urgent: true,
    location: 'Federal capital Territory',
    posted: 'Posted 2 days ago',
    description: [
      'Monitoring and replenishing office supplies, and coordinating with vendors.',
      'Supporting staff with various tasks, including preparing documents, organizing meetings, and handling travel arrangements.'
    ]
  },
  {
    id: 2,
    title: 'Office Assistant',
    company: 'CBN',
    logo: '/cbn-logo.png',
    type: 'Full-time',
    urgent: true,
    location: 'Federal capital Territory',
    posted: 'Posted 2 days ago',
    description: [
      'Monitoring and replenishing office supplies, and coordinating with vendors.',
      'Supporting staff with various tasks, including preparing documents, organizing meetings, and handling travel arrangements.'
    ]
  }
]

const jobTypes = ['Full-time', 'Freelance', 'Volunteer', 'Part-time']

function JobCard({ job }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
            <span className="text-xs font-bold text-gray-500">{job.company}</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{job.title}</h3>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-500">{job.company}</span>
              <span className="text-primary">• {job.type}</span>
              {job.urgent && (
                <span className="px-2 py-0.5 bg-pink-50 text-primary text-xs rounded-full border border-primary">
                  Urgent Hiring
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <MapPin className="w-4 h-4" />
            {job.location}
          </div>
          <p className="text-sm text-gray-400">{job.posted}</p>
        </div>
      </div>

      <ul className="list-disc list-inside text-gray-600 text-sm space-y-1 mb-4">
        {job.description.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <Button variant="primary" size="sm">
        Apply
      </Button>
    </div>
  )
}

export function Jobs() {
  const [selectedTypes, setSelectedTypes] = useState(['Full-time'])
  const [hasFilters, setHasFilters] = useState(true)

  const toggleType = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    )
  }

  return (
    <MainLayout>
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 mb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          <span className="text-primary">Verified</span> job listings, network and connect
        </h1>
        <p className="text-gray-600">
          Building meaningful connections with people fosters collaboration, understanding, and shared growth.
        </p>
      </div>

      <div className="flex gap-6">
        <aside className="w-64 flex-shrink-0">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Filter</h3>
              {hasFilters && (
                <button
                  onClick={() => {
                    setSelectedTypes([])
                    setHasFilters(false)
                  }}
                  className="flex items-center gap-1 text-primary text-sm"
                >
                  Clear All <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">Date</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="DD/MM/YYYY"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-3 block">Job Type</label>
              <div className="space-y-3">
                {jobTypes.map((type) => (
                  <Checkbox
                    key={type}
                    checked={selectedTypes.includes(type)}
                    onChange={() => toggleType(type)}
                    label={type}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Organization Type</label>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search job title"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Location"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
            <Button>Search</Button>
          </div>

          <p className="text-sm text-gray-600 mb-4">200 Job Results</p>

          <div className="space-y-4">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
