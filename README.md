This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

Use Node.js 24 and npm. Install the locked dependencies and start the development server.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

## Contact form

The contact form is off by default. The site can run without an email account or email template URLs.

To restore the form, set `NEXT_PUBLIC_CONTACT_FORM_ENABLED=true` and add the Zoho sender credentials and both email template URLs from `.env.example`. Use templates with the current domain and contact details. Set `NEXT_PUBLIC_CONTACT_EMAIL` to publish a footer email link and direct enquiries to that address. By default, enquiries go to the SMTP account.

Redeploy after changing the flag or public email address. Next.js reads both values during the build.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
