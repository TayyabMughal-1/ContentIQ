# ContentIQ CMS Setup Guide

## Overview

This guide explains how to set up a **free CMS** for your ContentIQ website so you can manage blog posts, feature updates, and documentation without editing HTML files.

## Recommended: Strapi (Free, Self-Hosted)

Strapi is an open-source headless CMS. You host it yourself (free), and it gives you a beautiful admin panel to manage all your content.

---

## Option 1: Strapi (Best for Full Control)

### Prerequisites
- Node.js 18+ installed
- A free [Railway.app](https://railway.app) or [Render.com](https://render.com) account for hosting

### Install Strapi Locally

```bash
# Create new Strapi project
npx create-strapi-app@latest contentiq-cms --quickstart

# Start the admin panel
cd contentiq-cms
npm run develop
```

Visit `http://localhost:1337/admin` and create your admin account.

### Content Types to Create

In Strapi Admin → Content-Type Builder, create these collections:

#### 1. Blog Post
```
title          → Text (required)
slug           → UID (from title, required)
excerpt        → Text (max 300 chars)
content        → Rich Text (required)
coverEmoji     → Text (single emoji e.g. 🎯)
category       → Enumeration: keyword-seo, technical-seo, e-e-a-t, readability, product-update
readTime       → Number (integer)
publishedAt    → DateTime
metaTitle      → Text
metaDescription→ Text (max 160)
targetKeyword  → Text
seoScore       → Number (0-100)
```

#### 2. Feature
```
title          → Text
description    → Text
icon           → Text (emoji)
colorStart     → Text (hex color)
colorEnd       → Text (hex color)
tags           → Component (repeatable): { label: Text }
sortOrder      → Number
```

#### 3. Testimonial
```
quote          → Text (required)
authorName     → Text (required)
authorRole     → Text
initials       → Text (2 chars)
gradientStart  → Text
gradientEnd    → Text
rating         → Number (1-5)
```

#### 4. Changelog Entry
```
version        → Text (e.g. v2.0)
releaseDate    → Date
title          → Text
changes        → Rich Text
type           → Enumeration: feature, fix, improvement
```

### Connect Strapi to Your Website

Add this fetch to your HTML pages to load dynamic content:

```javascript
// Load blog posts from Strapi
async function loadBlogPosts() {
  const res = await fetch('https://your-strapi-app.railway.app/api/blog-posts?populate=*&sort=publishedAt:desc');
  const data = await res.json();
  return data.data;
}

// Render a blog card
function renderCard(post) {
  return `
    <div class="blog-card">
      <div class="blog-thumb" style="background:linear-gradient(135deg,rgba(124,92,252,0.15),rgba(92,244,252,0.1))">
        ${post.attributes.coverEmoji || '📝'}
      </div>
      <div class="blog-body">
        <div class="blog-tag">${post.attributes.category?.toUpperCase()}</div>
        <h3>${post.attributes.title}</h3>
        <p>${post.attributes.excerpt}</p>
        <div class="blog-meta">
          <span>📅 ${new Date(post.attributes.publishedAt).toLocaleDateString()}</span>
          <span>⏱ ${post.attributes.readTime} min</span>
        </div>
      </div>
    </div>
  `;
}
```

### Deploy Strapi Free on Railway

1. Push your Strapi project to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Add environment variables:
   ```
   DATABASE_CLIENT=sqlite
   NODE_ENV=production
   APP_KEYS=your-random-key
   JWT_SECRET=your-jwt-secret
   ```
4. Your CMS will be live at `https://your-app.railway.app`

---

## Option 2: Netlify CMS (Easiest Setup)

If you host your website on Netlify, you can add a free Git-based CMS with zero backend needed.

### Setup

1. Deploy your website to [Netlify](https://netlify.com) (free)
2. Create `admin/config.yml`:

```yaml
backend:
  name: git-gateway
  branch: main

media_folder: "images"

collections:
  - name: "posts"
    label: "Blog Posts"
    folder: "_posts"
    create: true
    fields:
      - { label: "Title", name: "title", widget: "string" }
      - { label: "Slug", name: "slug", widget: "string" }
      - { label: "Category", name: "category", widget: "select",
          options: ["keyword-seo", "technical-seo", "e-e-a-t", "readability"] }
      - { label: "Emoji", name: "emoji", widget: "string" }
      - { label: "Excerpt", name: "excerpt", widget: "text" }
      - { label: "Body", name: "body", widget: "markdown" }
      - { label: "Read Time", name: "readTime", widget: "number" }
      - { label: "Target Keyword", name: "targetKeyword", widget: "string" }
      - { label: "SEO Score", name: "seoScore", widget: "number", min: 0, max: 100 }
```

3. Create `admin/index.html`:
```html
<!DOCTYPE html>
<html><head>
  <title>ContentIQ Admin</title>
  <script src="https://unpkg.com/netlify-cms@^2.0.0/dist/netlify-cms.js"></script>
</head><body></body></html>
```

4. Enable Identity + Git Gateway in Netlify settings
5. Access your CMS at `https://yoursite.netlify.app/admin`

---

## Option 3: Contentful (Free Tier)

Contentful's free tier allows 25,000 API calls/month and up to 5 users.

1. Sign up at [contentful.com](https://contentful.com)
2. Create a Space called "ContentIQ Website"
3. Create Content Models matching the fields above
4. Use their Content Delivery API to fetch data
5. Free tier is sufficient for most small sites

---

## SEO Workflow with CMS

Once your CMS is set up, here's the recommended workflow for publishing optimized content:

1. **Write your draft** in the CMS
2. **Preview the page** in your browser
3. **Run ContentIQ audit** on the preview URL
4. **Note your score** — save it in the `seoScore` field
5. **Fix HIGH priority issues** from the audit
6. **Re-audit** until score ≥ 70
7. **Publish** the post

This ensures every piece of content you publish meets your SEO quality standard.

---

## Quick Reference: CMS Comparison

| Feature | Strapi | Netlify CMS | Contentful |
|---------|--------|-------------|------------|
| Cost | Free (self-host) | Free | Free tier |
| Setup difficulty | Medium | Easy | Easy |
| Hosting required | Yes (Railway/Render) | No (Git-based) | No |
| API | REST + GraphQL | Git files | REST + GraphQL |
| Best for | Full control | Simple blogs | Teams |

---

## Need Help?

- Email: support@contentiq.app
- Docs: contentiq.app/docs
- Strapi docs: docs.strapi.io
