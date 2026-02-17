# Community Crowdfunding

A Next.js application for community-driven crowdfunding where users can discover, support, and create local projects.

## Features

- Browse projects by category (Community, Environment, Education, Arts, Technology)
- View project details including funding progress, timelines, and organizer info
- Create new projects with image search integration
- Responsive design with mobile hamburger menu
- Dark/light theme support

## Project Structure

- `app/` - Next.js App Router pages and API routes
- `components/` - Reusable UI components
- `data/projects.json` - Project data with `imageSearchTerm` for dynamic images

## How It Works

Projects are stored in `data/projects.json`. Each project has an `imageSearchTerm` field that fetches a relevant image from Unsplash automatically. When creating a new project, users can search and select images through the built-in image picker.

## Unsplash Image Integration

This app uses Unsplash for project images. To set up:

1. Get an API key at https://unsplash.com/developers (create account, create app, copy Access Key)
2. Add `UNSPLASH_ACCESS_KEY=your_key` to your environment variables
3. The API route at `app/api/unsplash/route.ts` proxies requests to Unsplash
4. Components fetch images via `/api/unsplash?query=search_term&per_page=1`

Free tier allows 50 requests/hour. Always credit photographers when displaying images.
