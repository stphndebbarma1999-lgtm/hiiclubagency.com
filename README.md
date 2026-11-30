# hiiclubagency.com

Hiiclub Agency is a Next.js App Router site. Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open the local address printed by Next.js. Page content and metadata live in
`app/`, and shared layout and browser interactions live in `app/_components/`.
Images, tutorial screenshots, and crawler files live in `public/`.

To verify and serve a production build:

```sh
npm run build
npm start
```

The original public `.html` routes and section anchors are retained.
`next.config.mjs` defines the permanent homepage redirect and response headers.
On Vercel, select the Next.js framework preset and use the default build settings.
