// US Area Code Database
// Source: NANPA (North American Numbering Plan Administration)

export interface AreaCodeInfo {
  city: string
  state: string
  stateCode: string
  timezone: string
}

export const AREA_CODES: Record<string, AreaCodeInfo> = {
  // Alabama
  '205': { city: 'Birmingham', state: 'Alabama', stateCode: 'AL', timezone: 'America/Chicago' },
  '251': { city: 'Mobile', state: 'Alabama', stateCode: 'AL', timezone: 'America/Chicago' },
  '256': { city: 'Huntsville', state: 'Alabama', stateCode: 'AL', timezone: 'America/Chicago' },
  '334': { city: 'Montgomery', state: 'Alabama', stateCode: 'AL', timezone: 'America/Chicago' },
  '938': { city: 'Huntsville', state: 'Alabama', stateCode: 'AL', timezone: 'America/Chicago' },
  
  // Alaska
  '907': { city: 'Anchorage', state: 'Alaska', stateCode: 'AK', timezone: 'America/Anchorage' },
  
  // Arizona
  '480': { city: 'Phoenix/Scottsdale', state: 'Arizona', stateCode: 'AZ', timezone: 'America/Phoenix' },
  '520': { city: 'Tucson', state: 'Arizona', stateCode: 'AZ', timezone: 'America/Phoenix' },
  '602': { city: 'Phoenix', state: 'Arizona', stateCode: 'AZ', timezone: 'America/Phoenix' },
  '623': { city: 'Phoenix West', state: 'Arizona', stateCode: 'AZ', timezone: 'America/Phoenix' },
  '928': { city: 'Flagstaff', state: 'Arizona', stateCode: 'AZ', timezone: 'America/Phoenix' },
  
  // Arkansas
  '479': { city: 'Fort Smith', state: 'Arkansas', stateCode: 'AR', timezone: 'America/Chicago' },
  '501': { city: 'Little Rock', state: 'Arkansas', stateCode: 'AR', timezone: 'America/Chicago' },
  '870': { city: 'Jonesboro', state: 'Arkansas', stateCode: 'AR', timezone: 'America/Chicago' },
  
  // California
  '209': { city: 'Stockton', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '213': { city: 'Los Angeles', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '310': { city: 'Los Angeles West', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '323': { city: 'Los Angeles', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '341': { city: 'Oakland', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '408': { city: 'San Jose', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '415': { city: 'San Francisco', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '424': { city: 'Los Angeles', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '442': { city: 'Oceanside', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '510': { city: 'Oakland', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '530': { city: 'Redding', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '559': { city: 'Fresno', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '562': { city: 'Long Beach', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '619': { city: 'San Diego', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '626': { city: 'Pasadena', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '628': { city: 'San Francisco', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '650': { city: 'San Mateo', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '657': { city: 'Anaheim', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '661': { city: 'Bakersfield', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '669': { city: 'San Jose', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '707': { city: 'Santa Rosa', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '714': { city: 'Anaheim', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '747': { city: 'Los Angeles', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '760': { city: 'Oceanside', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '805': { city: 'Ventura', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '818': { city: 'Burbank', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '831': { city: 'Salinas', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '858': { city: 'San Diego', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '909': { city: 'San Bernardino', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '916': { city: 'Sacramento', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '925': { city: 'Concord', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '949': { city: 'Irvine', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  '951': { city: 'Riverside', state: 'California', stateCode: 'CA', timezone: 'America/Los_Angeles' },
  
  // Colorado
  '303': { city: 'Denver', state: 'Colorado', stateCode: 'CO', timezone: 'America/Denver' },
  '719': { city: 'Colorado Springs', state: 'Colorado', stateCode: 'CO', timezone: 'America/Denver' },
  '720': { city: 'Denver', state: 'Colorado', stateCode: 'CO', timezone: 'America/Denver' },
  '970': { city: 'Fort Collins', state: 'Colorado', stateCode: 'CO', timezone: 'America/Denver' },
  
  // Connecticut
  '203': { city: 'New Haven', state: 'Connecticut', stateCode: 'CT', timezone: 'America/New_York' },
  '475': { city: 'New Haven', state: 'Connecticut', stateCode: 'CT', timezone: 'America/New_York' },
  '860': { city: 'Hartford', state: 'Connecticut', stateCode: 'CT', timezone: 'America/New_York' },
  '959': { city: 'Hartford', state: 'Connecticut', stateCode: 'CT', timezone: 'America/New_York' },
  
  // Delaware
  '302': { city: 'Wilmington', state: 'Delaware', stateCode: 'DE', timezone: 'America/New_York' },
  
  // Florida
  '239': { city: 'Fort Myers', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '305': { city: 'Miami', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '321': { city: 'Orlando', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '352': { city: 'Gainesville', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '386': { city: 'Daytona Beach', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '407': { city: 'Orlando', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '561': { city: 'West Palm Beach', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '689': { city: 'Orlando', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '727': { city: 'St. Petersburg', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '754': { city: 'Fort Lauderdale', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '772': { city: 'Port St. Lucie', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '786': { city: 'Miami', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '813': { city: 'Tampa', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '850': { city: 'Tallahassee', state: 'Florida', stateCode: 'FL', timezone: 'America/Chicago' },
  '863': { city: 'Lakeland', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '904': { city: 'Jacksonville', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '941': { city: 'Sarasota', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  '954': { city: 'Fort Lauderdale', state: 'Florida', stateCode: 'FL', timezone: 'America/New_York' },
  
  // Georgia
  '229': { city: 'Albany', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  '404': { city: 'Atlanta', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  '470': { city: 'Atlanta', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  '478': { city: 'Macon', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  '678': { city: 'Atlanta', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  '706': { city: 'Augusta', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  '762': { city: 'Augusta', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  '770': { city: 'Atlanta Suburbs', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  '912': { city: 'Savannah', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  '943': { city: 'Savannah', state: 'Georgia', stateCode: 'GA', timezone: 'America/New_York' },
  
  // Hawaii
  '808': { city: 'Honolulu', state: 'Hawaii', stateCode: 'HI', timezone: 'Pacific/Honolulu' },
  
  // Idaho
  '208': { city: 'Boise', state: 'Idaho', stateCode: 'ID', timezone: 'America/Boise' },
  '986': { city: 'Boise', state: 'Idaho', stateCode: 'ID', timezone: 'America/Boise' },
  
  // Illinois
  '217': { city: 'Springfield', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '224': { city: 'Arlington Heights', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '309': { city: 'Peoria', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '312': { city: 'Chicago', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '331': { city: 'Aurora', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '618': { city: 'Belleville', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '630': { city: 'Aurora', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '708': { city: 'Cicero', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '773': { city: 'Chicago', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '779': { city: 'Rockford', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '815': { city: 'Rockford', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '847': { city: 'Evanston', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  '872': { city: 'Chicago', state: 'Illinois', stateCode: 'IL', timezone: 'America/Chicago' },
  
  // Indiana
  '219': { city: 'Gary', state: 'Indiana', stateCode: 'IN', timezone: 'America/Chicago' },
  '260': { city: 'Fort Wayne', state: 'Indiana', stateCode: 'IN', timezone: 'America/Indiana/Indianapolis' },
  '317': { city: 'Indianapolis', state: 'Indiana', stateCode: 'IN', timezone: 'America/Indiana/Indianapolis' },
  '463': { city: 'Indianapolis', state: 'Indiana', stateCode: 'IN', timezone: 'America/Indiana/Indianapolis' },
  '574': { city: 'South Bend', state: 'Indiana', stateCode: 'IN', timezone: 'America/Indiana/Indianapolis' },
  '765': { city: 'Lafayette', state: 'Indiana', stateCode: 'IN', timezone: 'America/Indiana/Indianapolis' },
  '812': { city: 'Evansville', state: 'Indiana', stateCode: 'IN', timezone: 'America/Indiana/Indianapolis' },
  '930': { city: 'Evansville', state: 'Indiana', stateCode: 'IN', timezone: 'America/Indiana/Indianapolis' },
  
  // Iowa
  '319': { city: 'Cedar Rapids', state: 'Iowa', stateCode: 'IA', timezone: 'America/Chicago' },
  '515': { city: 'Des Moines', state: 'Iowa', stateCode: 'IA', timezone: 'America/Chicago' },
  '563': { city: 'Davenport', state: 'Iowa', stateCode: 'IA', timezone: 'America/Chicago' },
  '641': { city: 'Mason City', state: 'Iowa', stateCode: 'IA', timezone: 'America/Chicago' },
  '712': { city: 'Sioux City', state: 'Iowa', stateCode: 'IA', timezone: 'America/Chicago' },
  
  // Kansas
  '316': { city: 'Wichita', state: 'Kansas', stateCode: 'KS', timezone: 'America/Chicago' },
  '620': { city: 'Dodge City', state: 'Kansas', stateCode: 'KS', timezone: 'America/Chicago' },
  '785': { city: 'Topeka', state: 'Kansas', stateCode: 'KS', timezone: 'America/Chicago' },
  '913': { city: 'Kansas City', state: 'Kansas', stateCode: 'KS', timezone: 'America/Chicago' },
  
  // Kentucky
  '270': { city: 'Bowling Green', state: 'Kentucky', stateCode: 'KY', timezone: 'America/Chicago' },
  '364': { city: 'Bowling Green', state: 'Kentucky', stateCode: 'KY', timezone: 'America/Chicago' },
  '502': { city: 'Louisville', state: 'Kentucky', stateCode: 'KY', timezone: 'America/Kentucky/Louisville' },
  '606': { city: 'Ashland', state: 'Kentucky', stateCode: 'KY', timezone: 'America/New_York' },
  '859': { city: 'Lexington', state: 'Kentucky', stateCode: 'KY', timezone: 'America/Kentucky/Louisville' },
  
  // Louisiana
  '225': { city: 'Baton Rouge', state: 'Louisiana', stateCode: 'LA', timezone: 'America/Chicago' },
  '318': { city: 'Shreveport', state: 'Louisiana', stateCode: 'LA', timezone: 'America/Chicago' },
  '337': { city: 'Lafayette', state: 'Louisiana', stateCode: 'LA', timezone: 'America/Chicago' },
  '504': { city: 'New Orleans', state: 'Louisiana', stateCode: 'LA', timezone: 'America/Chicago' },
  '985': { city: 'Houma', state: 'Louisiana', stateCode: 'LA', timezone: 'America/Chicago' },
  
  // Maine
  '207': { city: 'Portland', state: 'Maine', stateCode: 'ME', timezone: 'America/New_York' },
  
  // Maryland
  '240': { city: 'Rockville', state: 'Maryland', stateCode: 'MD', timezone: 'America/New_York' },
  '301': { city: 'Rockville', state: 'Maryland', stateCode: 'MD', timezone: 'America/New_York' },
  '410': { city: 'Baltimore', state: 'Maryland', stateCode: 'MD', timezone: 'America/New_York' },
  '443': { city: 'Baltimore', state: 'Maryland', stateCode: 'MD', timezone: 'America/New_York' },
  '667': { city: 'Baltimore', state: 'Maryland', stateCode: 'MD', timezone: 'America/New_York' },
  
  // Massachusetts
  '339': { city: 'Boston', state: 'Massachusetts', stateCode: 'MA', timezone: 'America/New_York' },
  '351': { city: 'Boston', state: 'Massachusetts', stateCode: 'MA', timezone: 'America/New_York' },
  '413': { city: 'Springfield', state: 'Massachusetts', stateCode: 'MA', timezone: 'America/New_York' },
  '508': { city: 'Worcester', state: 'Massachusetts', stateCode: 'MA', timezone: 'America/New_York' },
  '617': { city: 'Boston', state: 'Massachusetts', stateCode: 'MA', timezone: 'America/New_York' },
  '774': { city: 'Worcester', state: 'Massachusetts', stateCode: 'MA', timezone: 'America/New_York' },
  '781': { city: 'Boston Suburbs', state: 'Massachusetts', stateCode: 'MA', timezone: 'America/New_York' },
  '857': { city: 'Boston', state: 'Massachusetts', stateCode: 'MA', timezone: 'America/New_York' },
  '978': { city: 'Lowell', state: 'Massachusetts', stateCode: 'MA', timezone: 'America/New_York' },
  
  // Michigan
  '231': { city: 'Muskegon', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '248': { city: 'Troy', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '269': { city: 'Kalamazoo', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '313': { city: 'Detroit', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '517': { city: 'Lansing', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '586': { city: 'Warren', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '616': { city: 'Grand Rapids', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '734': { city: 'Ann Arbor', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '810': { city: 'Flint', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '906': { city: 'Marquette', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '947': { city: 'Troy', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  '989': { city: 'Saginaw', state: 'Michigan', stateCode: 'MI', timezone: 'America/Detroit' },
  
  // Minnesota
  '218': { city: 'Duluth', state: 'Minnesota', stateCode: 'MN', timezone: 'America/Chicago' },
  '320': { city: 'St. Cloud', state: 'Minnesota', stateCode: 'MN', timezone: 'America/Chicago' },
  '507': { city: 'Rochester', state: 'Minnesota', stateCode: 'MN', timezone: 'America/Chicago' },
  '612': { city: 'Minneapolis', state: 'Minnesota', stateCode: 'MN', timezone: 'America/Chicago' },
  '651': { city: 'St. Paul', state: 'Minnesota', stateCode: 'MN', timezone: 'America/Chicago' },
  '763': { city: 'Brooklyn Park', state: 'Minnesota', stateCode: 'MN', timezone: 'America/Chicago' },
  '952': { city: 'Bloomington', state: 'Minnesota', stateCode: 'MN', timezone: 'America/Chicago' },
  
  // Mississippi
  '228': { city: 'Biloxi', state: 'Mississippi', stateCode: 'MS', timezone: 'America/Chicago' },
  '601': { city: 'Jackson', state: 'Mississippi', stateCode: 'MS', timezone: 'America/Chicago' },
  '662': { city: 'Tupelo', state: 'Mississippi', stateCode: 'MS', timezone: 'America/Chicago' },
  '769': { city: 'Jackson', state: 'Mississippi', stateCode: 'MS', timezone: 'America/Chicago' },
  
  // Missouri
  '314': { city: 'St. Louis', state: 'Missouri', stateCode: 'MO', timezone: 'America/Chicago' },
  '417': { city: 'Springfield', state: 'Missouri', stateCode: 'MO', timezone: 'America/Chicago' },
  '573': { city: 'Columbia', state: 'Missouri', stateCode: 'MO', timezone: 'America/Chicago' },
  '636': { city: 'St. Charles', state: 'Missouri', stateCode: 'MO', timezone: 'America/Chicago' },
  '660': { city: 'Sedalia', state: 'Missouri', stateCode: 'MO', timezone: 'America/Chicago' },
  '816': { city: 'Kansas City', state: 'Missouri', stateCode: 'MO', timezone: 'America/Chicago' },
  
  // Montana
  '406': { city: 'Billings', state: 'Montana', stateCode: 'MT', timezone: 'America/Denver' },
  
  // Nebraska
  '308': { city: 'Grand Island', state: 'Nebraska', stateCode: 'NE', timezone: 'America/Chicago' },
  '402': { city: 'Omaha', state: 'Nebraska', stateCode: 'NE', timezone: 'America/Chicago' },
  '531': { city: 'Omaha', state: 'Nebraska', stateCode: 'NE', timezone: 'America/Chicago' },
  
  // Nevada
  '702': { city: 'Las Vegas', state: 'Nevada', stateCode: 'NV', timezone: 'America/Los_Angeles' },
  '725': { city: 'Las Vegas', state: 'Nevada', stateCode: 'NV', timezone: 'America/Los_Angeles' },
  '775': { city: 'Reno', state: 'Nevada', stateCode: 'NV', timezone: 'America/Los_Angeles' },
  
  // New Hampshire
  '603': { city: 'Manchester', state: 'New Hampshire', stateCode: 'NH', timezone: 'America/New_York' },
  
  // New Jersey
  '201': { city: 'Jersey City', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  '551': { city: 'Jersey City', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  '609': { city: 'Trenton', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  '640': { city: 'Trenton', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  '732': { city: 'New Brunswick', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  '848': { city: 'New Brunswick', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  '856': { city: 'Camden', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  '862': { city: 'Newark', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  '908': { city: 'Elizabeth', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  '973': { city: 'Newark', state: 'New Jersey', stateCode: 'NJ', timezone: 'America/New_York' },
  
  // New Mexico
  '505': { city: 'Albuquerque', state: 'New Mexico', stateCode: 'NM', timezone: 'America/Denver' },
  '575': { city: 'Las Cruces', state: 'New Mexico', stateCode: 'NM', timezone: 'America/Denver' },
  
  // New York
  '212': { city: 'New York City', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '315': { city: 'Syracuse', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '332': { city: 'New York City', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '347': { city: 'New York City', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '516': { city: 'Long Island', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '518': { city: 'Albany', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '585': { city: 'Rochester', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '607': { city: 'Binghamton', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '631': { city: 'Long Island', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '646': { city: 'New York City', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '680': { city: 'Syracuse', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '716': { city: 'Buffalo', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '718': { city: 'New York City', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '838': { city: 'Albany', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '845': { city: 'Poughkeepsie', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '914': { city: 'White Plains', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '917': { city: 'New York City', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '929': { city: 'New York City', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  '934': { city: 'Long Island', state: 'New York', stateCode: 'NY', timezone: 'America/New_York' },
  
  // North Carolina
  '252': { city: 'Greenville', state: 'North Carolina', stateCode: 'NC', timezone: 'America/New_York' },
  '336': { city: 'Greensboro', state: 'North Carolina', stateCode: 'NC', timezone: 'America/New_York' },
  '704': { city: 'Charlotte', state: 'North Carolina', stateCode: 'NC', timezone: 'America/New_York' },
  '743': { city: 'Greensboro', state: 'North Carolina', stateCode: 'NC', timezone: 'America/New_York' },
  '828': { city: 'Asheville', state: 'North Carolina', stateCode: 'NC', timezone: 'America/New_York' },
  '910': { city: 'Fayetteville', state: 'North Carolina', stateCode: 'NC', timezone: 'America/New_York' },
  '919': { city: 'Raleigh', state: 'North Carolina', stateCode: 'NC', timezone: 'America/New_York' },
  '980': { city: 'Charlotte', state: 'North Carolina', stateCode: 'NC', timezone: 'America/New_York' },
  '984': { city: 'Raleigh', state: 'North Carolina', stateCode: 'NC', timezone: 'America/New_York' },
  
  // North Dakota
  '701': { city: 'Fargo', state: 'North Dakota', stateCode: 'ND', timezone: 'America/Chicago' },
  
  // Ohio
  '216': { city: 'Cleveland', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '220': { city: 'Newark', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '234': { city: 'Akron', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '283': { city: 'Cincinnati', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '326': { city: 'Dayton', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '330': { city: 'Akron', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '380': { city: 'Columbus', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '419': { city: 'Toledo', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '440': { city: 'Parma', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '513': { city: 'Cincinnati', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '567': { city: 'Toledo', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '614': { city: 'Columbus', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '740': { city: 'Newark', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  '937': { city: 'Dayton', state: 'Ohio', stateCode: 'OH', timezone: 'America/New_York' },
  
  // Oklahoma
  '405': { city: 'Oklahoma City', state: 'Oklahoma', stateCode: 'OK', timezone: 'America/Chicago' },
  '539': { city: 'Tulsa', state: 'Oklahoma', stateCode: 'OK', timezone: 'America/Chicago' },
  '580': { city: 'Lawton', state: 'Oklahoma', stateCode: 'OK', timezone: 'America/Chicago' },
  '918': { city: 'Tulsa', state: 'Oklahoma', stateCode: 'OK', timezone: 'America/Chicago' },
  
  // Oregon
  '458': { city: 'Eugene', state: 'Oregon', stateCode: 'OR', timezone: 'America/Los_Angeles' },
  '503': { city: 'Portland', state: 'Oregon', stateCode: 'OR', timezone: 'America/Los_Angeles' },
  '541': { city: 'Eugene', state: 'Oregon', stateCode: 'OR', timezone: 'America/Los_Angeles' },
  '971': { city: 'Portland', state: 'Oregon', stateCode: 'OR', timezone: 'America/Los_Angeles' },
  
  // Pennsylvania
  '215': { city: 'Philadelphia', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '223': { city: 'Harrisburg', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '267': { city: 'Philadelphia', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '272': { city: 'Scranton', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '412': { city: 'Pittsburgh', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '445': { city: 'Philadelphia', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '484': { city: 'Allentown', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '570': { city: 'Scranton', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '610': { city: 'Allentown', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '717': { city: 'Harrisburg', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '724': { city: 'Pittsburgh', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '814': { city: 'Erie', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '835': { city: 'Allentown', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  '878': { city: 'Pittsburgh', state: 'Pennsylvania', stateCode: 'PA', timezone: 'America/New_York' },
  
  // Rhode Island
  '401': { city: 'Providence', state: 'Rhode Island', stateCode: 'RI', timezone: 'America/New_York' },
  
  // South Carolina
  '803': { city: 'Columbia', state: 'South Carolina', stateCode: 'SC', timezone: 'America/New_York' },
  '839': { city: 'Columbia', state: 'South Carolina', stateCode: 'SC', timezone: 'America/New_York' },
  '843': { city: 'Charleston', state: 'South Carolina', stateCode: 'SC', timezone: 'America/New_York' },
  '854': { city: 'Charleston', state: 'South Carolina', stateCode: 'SC', timezone: 'America/New_York' },
  '864': { city: 'Greenville', state: 'South Carolina', stateCode: 'SC', timezone: 'America/New_York' },
  
  // South Dakota
  '605': { city: 'Sioux Falls', state: 'South Dakota', stateCode: 'SD', timezone: 'America/Chicago' },
  
  // Tennessee
  '423': { city: 'Chattanooga', state: 'Tennessee', stateCode: 'TN', timezone: 'America/New_York' },
  '615': { city: 'Nashville', state: 'Tennessee', stateCode: 'TN', timezone: 'America/Chicago' },
  '629': { city: 'Nashville', state: 'Tennessee', stateCode: 'TN', timezone: 'America/Chicago' },
  '731': { city: 'Jackson', state: 'Tennessee', stateCode: 'TN', timezone: 'America/Chicago' },
  '865': { city: 'Knoxville', state: 'Tennessee', stateCode: 'TN', timezone: 'America/New_York' },
  '901': { city: 'Memphis', state: 'Tennessee', stateCode: 'TN', timezone: 'America/Chicago' },
  '931': { city: 'Clarksville', state: 'Tennessee', stateCode: 'TN', timezone: 'America/Chicago' },
  
  // Texas
  '210': { city: 'San Antonio', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '214': { city: 'Dallas', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '254': { city: 'Waco', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '281': { city: 'Houston', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '325': { city: 'Abilene', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '346': { city: 'Houston', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '361': { city: 'Corpus Christi', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '409': { city: 'Beaumont', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '430': { city: 'Tyler', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '432': { city: 'Midland', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '469': { city: 'Dallas', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '512': { city: 'Austin', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '682': { city: 'Fort Worth', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '713': { city: 'Houston', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '726': { city: 'San Antonio', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '737': { city: 'Austin', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '806': { city: 'Lubbock', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '817': { city: 'Fort Worth', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '830': { city: 'New Braunfels', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '832': { city: 'Houston', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '903': { city: 'Tyler', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '915': { city: 'El Paso', state: 'Texas', stateCode: 'TX', timezone: 'America/Denver' },
  '936': { city: 'Conroe', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '940': { city: 'Denton', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '956': { city: 'Laredo', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '972': { city: 'Dallas', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  '979': { city: 'College Station', state: 'Texas', stateCode: 'TX', timezone: 'America/Chicago' },
  
  // Utah
  '385': { city: 'Salt Lake City', state: 'Utah', stateCode: 'UT', timezone: 'America/Denver' },
  '435': { city: 'St. George', state: 'Utah', stateCode: 'UT', timezone: 'America/Denver' },
  '801': { city: 'Salt Lake City', state: 'Utah', stateCode: 'UT', timezone: 'America/Denver' },
  
  // Vermont
  '802': { city: 'Burlington', state: 'Vermont', stateCode: 'VT', timezone: 'America/New_York' },
  
  // Virginia
  '276': { city: 'Bristol', state: 'Virginia', stateCode: 'VA', timezone: 'America/New_York' },
  '434': { city: 'Lynchburg', state: 'Virginia', stateCode: 'VA', timezone: 'America/New_York' },
  '540': { city: 'Roanoke', state: 'Virginia', stateCode: 'VA', timezone: 'America/New_York' },
  '571': { city: 'Arlington', state: 'Virginia', stateCode: 'VA', timezone: 'America/New_York' },
  '703': { city: 'Arlington', state: 'Virginia', stateCode: 'VA', timezone: 'America/New_York' },
  '757': { city: 'Norfolk', state: 'Virginia', stateCode: 'VA', timezone: 'America/New_York' },
  '804': { city: 'Richmond', state: 'Virginia', stateCode: 'VA', timezone: 'America/New_York' },
  '826': { city: 'Roanoke', state: 'Virginia', stateCode: 'VA', timezone: 'America/New_York' },
  '948': { city: 'Norfolk', state: 'Virginia', stateCode: 'VA', timezone: 'America/New_York' },
  
  // Washington
  '206': { city: 'Seattle', state: 'Washington', stateCode: 'WA', timezone: 'America/Los_Angeles' },
  '253': { city: 'Tacoma', state: 'Washington', stateCode: 'WA', timezone: 'America/Los_Angeles' },
  '360': { city: 'Vancouver', state: 'Washington', stateCode: 'WA', timezone: 'America/Los_Angeles' },
  '425': { city: 'Bellevue', state: 'Washington', stateCode: 'WA', timezone: 'America/Los_Angeles' },
  '509': { city: 'Spokane', state: 'Washington', stateCode: 'WA', timezone: 'America/Los_Angeles' },
  '564': { city: 'Vancouver', state: 'Washington', stateCode: 'WA', timezone: 'America/Los_Angeles' },
  
  // Washington DC
  '202': { city: 'Washington', state: 'District of Columbia', stateCode: 'DC', timezone: 'America/New_York' },
  '771': { city: 'Washington', state: 'District of Columbia', stateCode: 'DC', timezone: 'America/New_York' },
  
  // West Virginia
  '304': { city: 'Charleston', state: 'West Virginia', stateCode: 'WV', timezone: 'America/New_York' },
  '681': { city: 'Charleston', state: 'West Virginia', stateCode: 'WV', timezone: 'America/New_York' },
  
  // Wisconsin
  '262': { city: 'Kenosha', state: 'Wisconsin', stateCode: 'WI', timezone: 'America/Chicago' },
  '274': { city: 'Green Bay', state: 'Wisconsin', stateCode: 'WI', timezone: 'America/Chicago' },
  '414': { city: 'Milwaukee', state: 'Wisconsin', stateCode: 'WI', timezone: 'America/Chicago' },
  '534': { city: 'Eau Claire', state: 'Wisconsin', stateCode: 'WI', timezone: 'America/Chicago' },
  '608': { city: 'Madison', state: 'Wisconsin', stateCode: 'WI', timezone: 'America/Chicago' },
  '715': { city: 'Eau Claire', state: 'Wisconsin', stateCode: 'WI', timezone: 'America/Chicago' },
  '920': { city: 'Green Bay', state: 'Wisconsin', stateCode: 'WI', timezone: 'America/Chicago' },
  
  // Wyoming
  '307': { city: 'Cheyenne', state: 'Wyoming', stateCode: 'WY', timezone: 'America/Denver' },
  
  // Toll-Free
  '800': { city: 'Toll-Free', state: 'North America', stateCode: 'NA', timezone: 'N/A' },
  '833': { city: 'Toll-Free', state: 'North America', stateCode: 'NA', timezone: 'N/A' },
  '844': { city: 'Toll-Free', state: 'North America', stateCode: 'NA', timezone: 'N/A' },
  '855': { city: 'Toll-Free', state: 'North America', stateCode: 'NA', timezone: 'N/A' },
  '866': { city: 'Toll-Free', state: 'North America', stateCode: 'NA', timezone: 'N/A' },
  '877': { city: 'Toll-Free', state: 'North America', stateCode: 'NA', timezone: 'N/A' },
  '888': { city: 'Toll-Free', state: 'North America', stateCode: 'NA', timezone: 'N/A' },
}
