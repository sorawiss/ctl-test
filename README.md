# Catthailog




### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start the development server
- `npm run dev:tina` - Start development server with TinaCMS
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run deploy` - Build and deploy to Cloudflare Workers
- `npm run cf-typegen` - Generate Cloudflare Workers types

## 🌐 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Required for TinaCMS
TINA_PUBLIC_IS_LOCAL=true
NEXT_PUBLIC_TINA_CLIENT_ID=your-client-id
TINA_TOKEN=your-token
TINA_SEARCH_TOKEN=your-search-token


# Email Function
AWS_ACCESS_KEY_ID=aws-access-key
AWS_SECRET_ACCESS_KEY=aws-secret-key
AWS_REGION=aws-region
IAM_USER=aws-iam-user
FROM_EMAIL=email-send-from
ADMIN_EMAIL=send-email-to-admin-and-customer
```


## 🛠️ Built With

- [Astro](https://astro.build/) - The web framework used
- [TinaCMS](https://tina.io/) - Headless CMS
- [Tailwind CSS](https://tailwindcss.com/) - For styling
- [Cloudflare Workers](https://workers.cloudflare.com/) - For deployment