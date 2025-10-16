# 📺 Digital Signage Platform

A professional real-time digital signage platform built with Next.js and Cosmic CMS. Manage displays, create playlists, and deliver synchronized content across multiple screens with instant updates.

![Digital Signage Platform](https://imgix.cosmicjs.com/7422af70-aa93-11f0-936e-dbe343b25d95-photo-1557426272-fc759fdf7a8d-1760621075678.jpg?w=1200&h=300&fit=crop&auto=format,compress)

## ✨ Features

- 🔐 **Secure Device Pairing** - 6-digit pairing code system for display connection
- ⚡ **Real-Time Synchronization** - WebSocket-based live content updates
- 📋 **Playlist Management** - Create, schedule, and organize content playlists
- 🎬 **Multi-Media Support** - Images, videos, and web URLs with custom durations
- 📊 **Display Dashboard** - Monitor all displays with status and location tracking
- 🔄 **Smooth Transitions** - Fade, slide, and zoom effects between content
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- 🌐 **Full-Screen Display Mode** - Optimized playback interface for digital signage

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68f0f0ce6a418d89725250eb&clone_repository=68f0f6ed6a418d8972525101)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Build an digital signage, which can play content on display in realtime, syncronization feature, for pairing the user should open url in a display like localhost:3000/pair which will display a pairing code, which if entered in the screen page the both device will be paired and any content selected will be played in the paired device in realtime, use reference of panasonic signedge, try making a replica of it"

### Code Generation Prompt

> Based on the content model I created for "Build an digital signage, which can play content on display in realtime, syncronization feature, for pairing the user should open url in a display like localhost:3000/pair which will display a pairing code, which if entered in the screen page the both device will be paired and any content selected will be played in the paired device in realtime, use reference of panasonic signedge, try making a replica of it", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Cosmic CMS** - Headless CMS for content management
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.IO** - Real-time bidirectional communication
- **Lucide React** - Modern icon library

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with bucket access
- Basic knowledge of React and Next.js

### Installation

1. Clone this repository
2. Install dependencies:
```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Cosmic SDK Examples

### Fetching Displays with Active Playlist

```typescript
import { cosmic } from '@/lib/cosmic'

const displays = await cosmic.objects
  .find({ type: 'displays' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Access connected playlist directly
displays.objects.forEach(display => {
  console.log(display.metadata?.active_playlist?.title)
})
```

### Creating a New Content Item

```typescript
await cosmic.objects.insertOne({
  type: 'content-items',
  title: 'New Promotion',
  metadata: {
    content_title: 'New Promotion',
    content_type: { key: 'image', value: 'Image' },
    media_file: 'promotion-banner.jpg',
    duration: 15,
    description: 'Summer sale promotion',
    tags: 'promotion, sale, summer',
    enable: true
  }
})
```

### Updating Display Status

```typescript
await cosmic.objects.updateOne(displayId, {
  metadata: {
    status: { key: 'active', value: 'Active' },
    last_connected: new Date().toISOString()
  }
})
```

## 🎨 Cosmic CMS Integration

This application uses three main content types:

### Displays
- Device pairing and management
- Status tracking (Active, Paired, Offline, Pending)
- Screen resolution and orientation
- Location tracking
- Active playlist assignment

### Content Items
- Multi-format support (Images, Videos, Web URLs)
- Configurable display duration
- Enable/disable toggle
- Tag-based organization
- Rich media metadata

### Playlists
- Multiple content items
- Loop and scheduling options
- Transition effects (Fade, Slide, Zoom)
- Active/inactive control
- Date-based scheduling

## 📱 Application Routes

- `/` - Dashboard with display overview
- `/displays` - Display management interface
- `/content` - Content library
- `/playlists` - Playlist creation and management
- `/pair` - Display pairing with code generation
- `/screen` - Full-screen playback interface
- `/screen/[displayId]` - Display-specific playback

## 🔧 Key Features Explained

### Device Pairing Flow

1. Open `/pair` on the display device
2. A unique 6-digit pairing code is generated
3. Enter the code in the control panel
4. Display is paired and ready for content

### Real-Time Synchronization

Uses WebSocket connections to push content updates instantly to all paired displays. When a playlist is assigned or content is updated, changes propagate within milliseconds.

### Playlist Playback

- Supports looping playlists
- Configurable transition effects
- Automatic progression based on content duration
- Scheduled playlist activation

## 🚀 Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy

### Environment Variables

Set these variables in your deployment platform:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Support

For questions or issues, please refer to the [Cosmic documentation](https://www.cosmicjs.com/docs) or open an issue in this repository.

<!-- README_END -->