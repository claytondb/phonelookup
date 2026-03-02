// Carrier Prefix Database
// Maps NPA (area code) to common carriers
// Note: With number portability, these are educated guesses based on original assignments

export const CARRIER_PREFIXES: Record<string, string> = {
  // Major carriers by area code prefix patterns
  // This is a simplified database - real carrier lookup requires LERG/NPAC data
  
  // Verizon common prefixes
  '201': 'Verizon Wireless',
  '212': 'Verizon Wireless',
  '347': 'Verizon Wireless',
  '646': 'Verizon Wireless',
  '917': 'Verizon Wireless',
  
  // AT&T common prefixes  
  '310': 'AT&T Wireless',
  '323': 'AT&T Wireless',
  '424': 'AT&T Wireless',
  '213': 'AT&T Wireless',
  
  // T-Mobile common prefixes
  '206': 'T-Mobile',
  '425': 'T-Mobile',
  '253': 'T-Mobile',
  
  // Note: Due to number portability, carriers cannot be definitively determined
  // without a real-time database lookup. This is indicative only.
}

// Major US carriers
export const CARRIERS = {
  VERIZON: 'Verizon Wireless',
  ATT: 'AT&T Wireless', 
  TMOBILE: 'T-Mobile',
  SPRINT: 'T-Mobile (formerly Sprint)',
  USCELLULAR: 'US Cellular',
  CRICKET: 'Cricket Wireless (AT&T)',
  METRO: 'Metro by T-Mobile',
  BOOST: 'Boost Mobile',
  VISIBLE: 'Visible (Verizon)',
  STRAIGHT_TALK: 'Straight Talk',
  GOOGLE_FI: 'Google Fi',
  MINT: 'Mint Mobile',
}

// VoIP providers
export const VOIP_PROVIDERS = {
  GOOGLE_VOICE: 'Google Voice',
  SKYPE: 'Skype',
  VONAGE: 'Vonage',
  RINGCENTRAL: 'RingCentral',
  GRASSHOPPER: 'Grasshopper',
  BANDWIDTH: 'Bandwidth.com',
  TWILIO: 'Twilio',
  PLIVO: 'Plivo',
}
