'use client'

import { useState } from 'react'

interface LookupResult {
  phoneNumber: string
  formatted: string
  valid: boolean
  countryCode: string
  country: string
  nationalNumber: string
  type: string
  carrier: string | null
  location: string | null
  timezone: string | null
  areaCode: string | null
  areaInfo: {
    city: string
    state: string
    stateCode: string
  } | null
  spamScore: number | null
  spamReports: number | null
  callerName: string | null
  lineType: string | null
  sources: string[]
  error?: string
}

export default function Home() {
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<LookupResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!phone.trim()) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch(`/api/lookup?phone=${encodeURIComponent(phone)}`)
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Lookup failed')
      } else {
        setResult(data)
      }
    } catch {
      setError('Failed to perform lookup')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white mb-3">
            📞 Phone Lookup
          </h1>
          <p className="text-gray-400">
            Free reverse phone search using public records. No payment required.
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="glass rounded-xl p-6">
            <div className="flex gap-3">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number (e.g., 555-123-4567)"
                className="flex-1 bg-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-lg border border-white/20"
              />
              <button
                type="submit"
                disabled={loading || !phone.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition"
              >
                {loading ? 'Looking up...' : 'Lookup'}
              </button>
            </div>
          </div>
        </form>

        {/* Error */}
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6 text-red-300">
            {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              Results for {result.formatted}
              {result.valid ? (
                <span className="text-xs bg-green-500/30 text-green-300 px-2 py-1 rounded">Valid</span>
              ) : (
                <span className="text-xs bg-red-500/30 text-red-300 px-2 py-1 rounded">Invalid</span>
              )}
            </h2>

            <div className="grid gap-4">
              {/* Basic Info */}
              <div className="result-card rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-400 mb-2">Basic Information</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">Country:</span>
                    <span className="text-white ml-2">{result.country} ({result.countryCode})</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Type:</span>
                    <span className="text-white ml-2">{result.type || 'Unknown'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">National #:</span>
                    <span className="text-white ml-2">{result.nationalNumber}</span>
                  </div>
                  {result.lineType && (
                    <div>
                      <span className="text-gray-500">Line Type:</span>
                      <span className="text-white ml-2">{result.lineType}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Location */}
              {result.areaInfo && (
                <div className="result-card rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Location (Area Code)</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500">Area Code:</span>
                      <span className="text-white ml-2">{result.areaCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">City:</span>
                      <span className="text-white ml-2">{result.areaInfo.city}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">State:</span>
                      <span className="text-white ml-2">{result.areaInfo.state} ({result.areaInfo.stateCode})</span>
                    </div>
                    {result.timezone && (
                      <div>
                        <span className="text-gray-500">Timezone:</span>
                        <span className="text-white ml-2">{result.timezone}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Carrier */}
              {result.carrier && (
                <div className="result-card rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Carrier</h3>
                  <p className="text-white">{result.carrier}</p>
                </div>
              )}

              {/* Caller Name */}
              {result.callerName && (
                <div className="result-card rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Caller Name (CNAM)</h3>
                  <p className="text-white text-lg font-medium">{result.callerName}</p>
                </div>
              )}

              {/* Spam Score */}
              {result.spamScore !== null && (
                <div className="result-card rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Spam Analysis</h3>
                  <div className="flex items-center gap-4">
                    <div className={`text-2xl font-bold ${
                      result.spamScore > 50 ? 'text-red-400' : 
                      result.spamScore > 25 ? 'text-yellow-400' : 'text-green-400'
                    }`}>
                      {result.spamScore}%
                    </div>
                    <div className="text-sm text-gray-400">
                      {result.spamReports} reports
                    </div>
                  </div>
                </div>
              )}

              {/* Sources */}
              <div className="text-xs text-gray-500 pt-2">
                Data sources: {result.sources.join(', ')}
              </div>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p className="mb-2">
            This tool uses publicly available data including area code databases,
            carrier information, and public records.
          </p>
          <p>
            No data is stored. For entertainment purposes only.
          </p>
        </div>
      </div>
    </main>
  )
}
