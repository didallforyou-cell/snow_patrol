# Urban Snow Patrol

A responsive lead-generation website for a residential and commercial snow-removal business serving Toronto and the Greater Toronto Area.

## Included

- Residential snow clearing
- Commercial property and small-lot service
- Walkway, entrance, salting, and de-icing offers
- One-time and seasonal service positioning
- Toronto/GTA service-area content
- Phone-first mobile layout and quote request form
- Local SEO metadata and structured data
- Accessibility, security headers, and production route handling

## Important before publishing

The phone number and email are temporary demonstration details:

- `(647) 555-0148`
- `dispatch@urbansnowpatrol.ca`

Replace them in `client/src/pages/Home.tsx` and `client/index.html`. The current quote form opens the visitor's email app with their request pre-filled; it does not store customer information.

## Run locally

```bash
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

## Validate

```bash
corepack pnpm check
corepack pnpm build
corepack pnpm audit --prod
```
