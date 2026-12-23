# Admire Nutra · redesign source

This is a separate Next.js 16.2.4 project for local review. The original upload is unchanged. Use a Node.js host for the app. A static HTML host alone cannot run the contact, quote, sign-in or dashboard routes.

## Local review

Use Node 24 LTS and npm. From this directory, run the following commands.

```sh
npm ci
npm run dev
```

Open http://localhost:3000/ in your browser. The catalogue, company information, guides and estimate calculator work without a database. A saved enquiry or account requires the server environment below. For a production-mode check, stop the development server and run these commands.

```sh
npm run lint
npm run build
npm start
```

## Environment and data

Copy `.env.example` to `.env.local` for local development or configure the same values on the host. Never distribute a populated environment file.

| Setting | Purpose |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | Set the verified public origin before building, including https. The fallback retains the original web.app origin. |
| MONGODB_URI | Server-only database connection. Use a separate empty staging database for review. |
| JWT_SECRET | Fresh server-only secret with at least 32 bytes of randomness, supplied through a secret manager. |

Leave `NEXT_PUBLIC_API_URL` unset to use the bundled server. The source package excludes the uploaded raw database, setup endpoint, default credentials, generated files and dependencies. It does not import existing records. Provision a staff account privately through the database administrator. Public registration creates client accounts only. If credentials from the original sample have ever been used in production, replace them before releasing this build.

## What changed

- All 36 public pages, the 404 view, 2 access pages and 2 dashboards retain their existing routes.
- The header, mobile drawer and footer share navigation data. The desktop WhatsApp shortcut floats at the edge. On small screens it sits in the header. It opens a draft for the visitor to send.
- The homepage uses real HTML text, a manually controlled photo gallery, service links, product categories, five formats, questions and a contact form.
- The catalogue searches 34 example formulation ideas in 8 categories. Product enquiries pass the topic through to the contact form. The three article routes have distinct content and metadata.
- The calculator keeps the submitted quantity tier alongside a numeric quantity. The 1000+ estimate covers the first 1000 units. A selected logo previews on the device. No file is uploaded. Server acknowledgement is required before success is shown.
- Enquiries and quote requests save to MongoDB. There is no outbound email, CRM sync, payment collection or automatic invoice generation. The invoice action prepares an email. Only orders submitted while signed in as a client are associated with that client.
- The staff dashboard is designed for request review, filtering, enquiry status changes and confirmed removal. It omits the sample financial projection. Deletion permanently removes a request, so test only with disposable staging records.
- Four supplied documents remain linked. The FDA file marked DRAFT and the detailed FSSAI and MSME files stay out of the public copy. The licence and MSME record can be requested. Leadership uses initials pending approved portraits.

## Where to edit

| File or folder | Content |
| --- | --- |
| src/data/site.js | Contact and default site settings |
| src/data/navigation.js | Header, footer, categories and links |
| src/components/common/home | Homepage gallery, styles and shared enquiry form |
| src/components/premium | Service and category content and shared templates |
| src/data/productForms.js and src/components/products | Format examples, diagrams and product finder |
| src/app/customize/page.js | Product options and illustrative price logic |
| src/app/blog/articles.js | Article text, covers, routes and intended links |
| src/app/certifications/page.js | Public document labels and file mapping |
| src/app/api, src/lib and src/models | Request handling, account permissions and database models |

## Business review before release

1. Confirm primary sales and WhatsApp +91 72918 56050 and secondary +91 84476 23792. The old direct line +91 95189 87291 differs from the footer. Confirm the email inboxes, legal entity, office and manufacturing addresses.
2. Review the supplied documents with their issuers. Match each document to the intended legal entity, activity, site and dates. Approve public disclosures. Review all photos, names, articles, catalogue examples and policy wording. The retained images come from the supplied site.
3. Approve pricing, tax, quantities, minimum runs, pack options and timelines. Estimates are for discussion only. Have staff confirm all commercial terms.
4. Configure a staging environment. Submit a test enquiry, quote and visit request. Verify persistence after a reload, client ownership, staff-only actions and the operational follow-up process. Confirm login expiry, backups, deletion policy, abuse controls and hosting configuration.
5. Rebuild with the correct origin. Verify sitemap, canonical links, document downloads, direct calls, email and WhatsApp destinations, actual mobile devices and live page performance before publication.

## Test scope

Both the uploaded site and this redesign were built locally. The redesign was checked in Chromium at widths of 320, 390, 768, 1024 and 1440 pixels for public pages and signed-out views. Account scenarios used simulated API responses. The local checks exercised navigation, catalogue filters, contact prefilling, failure and retry, estimate submission, role redirects and dashboard actions. No production account, live database, real customer, CRM or hosted deployment was used.
