import { NextRequest, NextResponse } from 'next/server'
import { parsePhoneNumber, isValidPhoneNumber, getCountryCallingCode } from 'libphonenumber-js'
import { AREA_CODES } from '@/data/areaCodes'
import { CARRIER_PREFIXES } from '@/data/carriers'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const phone = searchParams.get('phone')

  if (!phone) {
    return NextResponse.json({ error: 'Phone number required' }, { status: 400 })
  }

  try {
    // Clean the phone number
    const cleaned = phone.replace(/[^\d+]/g, '')
    
    // Try to parse with US default
    let phoneNumber
    let countryCode = 'US'
    
    try {
      // First try parsing as-is
      if (cleaned.startsWith('+')) {
        phoneNumber = parsePhoneNumber(cleaned)
      } else {
        // Assume US if no country code
        phoneNumber = parsePhoneNumber(cleaned, 'US')
      }
      countryCode = phoneNumber.country || 'US'
    } catch {
      // If parsing fails, try with +1 prefix
      try {
        phoneNumber = parsePhoneNumber('+1' + cleaned, 'US')
      } catch {
        return NextResponse.json({ 
          error: 'Invalid phone number format',
          phoneNumber: phone,
          valid: false 
        }, { status: 400 })
      }
    }

    const valid = isValidPhoneNumber(phoneNumber.number)
    const nationalNumber = phoneNumber.nationalNumber
    const formatted = phoneNumber.formatNational()
    
    // Extract area code (first 3 digits for US numbers)
    const areaCode = countryCode === 'US' ? nationalNumber.slice(0, 3) : null
    
    // Look up area code info
    const areaInfo = areaCode ? AREA_CODES[areaCode] || null : null
    
    // Determine phone type
    const phoneType = phoneNumber.getType() || 'UNKNOWN'
    
    // Look up carrier based on prefix (NPA-NXX for US)
    let carrier = null
    if (countryCode === 'US' && nationalNumber.length >= 6) {
      const prefix = nationalNumber.slice(0, 6)
      carrier = CARRIER_PREFIXES[prefix] || null
      
      // Try shorter prefixes
      if (!carrier) {
        carrier = CARRIER_PREFIXES[nationalNumber.slice(0, 3)] || null
      }
    }
    
    // Determine line type
    let lineType = null
    switch (phoneType) {
      case 'MOBILE':
        lineType = 'Mobile/Cellular'
        break
      case 'FIXED_LINE':
        lineType = 'Landline'
        break
      case 'FIXED_LINE_OR_MOBILE':
        lineType = 'Landline or Mobile'
        break
      case 'VOIP':
        lineType = 'VoIP'
        break
      case 'TOLL_FREE':
        lineType = 'Toll-Free'
        break
      case 'PREMIUM_RATE':
        lineType = 'Premium Rate'
        break
      case 'PERSONAL_NUMBER':
        lineType = 'Personal Number'
        break
    }
    
    // Get timezone from area code
    let timezone = null
    if (areaInfo?.timezone) {
      timezone = areaInfo.timezone
    }
    
    // Country name
    const countryNames: Record<string, string> = {
      'US': 'United States',
      'CA': 'Canada',
      'GB': 'United Kingdom',
      'AU': 'Australia',
      'DE': 'Germany',
      'FR': 'France',
      'JP': 'Japan',
      'MX': 'Mexico',
      'IN': 'India',
      'CN': 'China',
    }
    
    const sources = ['libphonenumber-js']
    if (areaInfo) sources.push('Area Code Database')
    if (carrier) sources.push('Carrier Database')

    return NextResponse.json({
      phoneNumber: phoneNumber.number,
      formatted,
      valid,
      countryCode,
      country: countryNames[countryCode] || countryCode,
      nationalNumber,
      type: phoneType,
      carrier,
      location: areaInfo ? `${areaInfo.city}, ${areaInfo.stateCode}` : null,
      timezone,
      areaCode,
      areaInfo,
      lineType,
      callerName: null, // Would need paid CNAM lookup
      spamScore: null,  // Would need spam database
      spamReports: null,
      sources
    })

  } catch (error) {
    console.error('Lookup error:', error)
    return NextResponse.json({ 
      error: 'Failed to lookup phone number',
      valid: false 
    }, { status: 500 })
  }
}
