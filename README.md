> 📦 **Archived** — VIN decode vs. seller-claims checker (NHTSA vPIC), built for a Devpost Tiny Tools test submission, Jul 2026 (test entry; not judged). Not maintained. Code and history remain browsable.

# VIN Buyer Check

VIN Buyer Check is a hackathon-sized Next.js app for private used-car buyers. It decodes a VIN with the official NHTSA vPIC API, compares the decoded vehicle identity against seller claims, and presents buyer next steps.

## What It Does

- Validates a full 17-character VIN before lookup.
- Calls NHTSA vPIC from a server-side Next.js route handler.
- Normalizes buyer-relevant fields: year, make, model, trim, body class, engine, fuel, plant country, and decode warnings.
- Compares seller-provided year, make, model, and trim against the VIN decode.
- Shows an honest price panel that does not fabricate market values.

## Pricing Caveat

NHTSA vPIC decodes vehicle specifications. It does not provide market valuation data. The first build uses a `noPricingProvider` fallback that captures asking-price context but refuses to judge whether the price is high or low until a real valuation source is connected and verified.

## Demo VIN

Use this VIN for local demo and tests:

```text
1HGCM82633A004352
```

Suggested mismatch demo:

- Seller year: `2004`
- Seller make: `Honda`
- Seller model: `Civic`
- Asking price: `$6,500`

## Run Locally

```bash
pnpm install
pnpm dev --hostname 127.0.0.1 --port 3010
```

Then open `http://127.0.0.1:3010`.

## Verify

```bash
pnpm test
pnpm build
```

## Notes For Judges

The app is intentionally narrow: it helps a buyer answer whether the VIN agrees with the seller's basic description. It does not claim accident history, title status, lien status, recall status, or authoritative market value.
