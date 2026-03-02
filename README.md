# 📞 Phone Lookup

Free reverse phone lookup using public records. No payment required.

## Features

- **Phone Validation** - Validates phone number format
- **Area Code Lookup** - City, state, and timezone from area codes
- **Line Type Detection** - Mobile, landline, VoIP, toll-free
- **Carrier Hints** - Best-guess carrier based on number patterns
- **International Support** - Works with US, Canada, and international numbers

## Data Sources

- [libphonenumber-js](https://github.com/catamphetamine/libphonenumber-js) - Google's phone parsing library
- NANPA Area Code Database - Public area code assignments
- Carrier prefix patterns - Original number assignments (note: number portability means carriers may differ)

## Running Locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Limitations

- **Carrier data is approximate** - Due to number portability, the original carrier may have changed
- **No name lookups** - CNAM (Caller ID Name) requires paid API access
- **No spam detection** - Would require integration with spam databases
- **Area codes show original location** - Mobile numbers may have moved

## Why Free?

Those paid lookup sites are charging for data that's largely public:
- Area codes are public record (NANPA)
- Phone number formats are standardized (ITU E.164)
- Line types can be inferred from number patterns

The only data that genuinely requires payment is:
- Real-time carrier lookup (requires LERG database access)
- CNAM (Caller ID Name) - requires telco agreements
- Spam scores - requires crowdsourced databases

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- libphonenumber-js

## License

MIT
