# Bookmark Manager

A modern, secure bookmark management application built with Next.js 15 and Clerk authentication. Organize your favorite links, articles, videos, and tools with tags and notes.

## Features

- 🔐 **Secure Authentication** - Powered by Clerk for user management
- 📚 **Bookmark Management** - Save URLs with titles, tags, and notes
- 🏷️ **Tag Organization** - Categorize bookmarks with custom tags
- 🔍 **Search & Filter** - Find bookmarks quickly with search and tag filtering
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 💾 **Local Storage** - Bookmarks are saved locally in your browser
- ✏️ **Edit & Delete** - Full CRUD operations for your bookmarks

## Tech Stack

- **Frontend**: Next.js 15 with React 19
- **Authentication**: Clerk
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **State Management**: React Hooks with localStorage persistence

## Getting Started

### Prerequisites

- Node.js 18.17+ 
- npm or yarn
- Clerk account (for authentication)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Clerk-MCP
```

2. Install dependencies:
```bash
npm install
```

3. Set up Clerk authentication:
   - Create a Clerk account at [clerk.com](https://clerk.com)
   - Create a new application
   - Copy your Clerk keys to environment variables

4. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Adding Bookmarks

1. Sign in to your account
2. Click "Add Bookmark" button
3. Fill in the URL, title, tags, and notes
4. Click "Save Bookmark"

### Managing Bookmarks

- **Search**: Use the search bar to find bookmarks by title, URL, notes, or tags
- **Filter**: Use the tag dropdown to filter bookmarks by specific tags
- **Edit**: Click the edit icon on any bookmark to modify it
- **Delete**: Click the delete icon to remove bookmarks

### Tags

- Add multiple tags to organize your bookmarks
- Tags are automatically suggested based on existing bookmarks
- Filter bookmarks by tags for better organization

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── layout.tsx      # Root layout with Clerk provider
│   ├── page.tsx        # Main bookmark manager page
│   └── globals.css     # Global styles and Tailwind imports
├── components/          # React components
│   ├── BookmarkForm.tsx    # Form for adding/editing bookmarks
│   ├── BookmarkCard.tsx    # Individual bookmark display
│   ├── BookmarkList.tsx    # List of bookmarks with search/filter
│   └── EditBookmarkModal.tsx # Modal for editing bookmarks
├── hooks/              # Custom React hooks
│   └── useBookmarks.ts # Bookmark management logic
└── types/              # TypeScript type definitions
    └── bookmark.ts     # Bookmark interface definitions
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Features

The application is built with modularity in mind:

- **Components**: Each component has a single responsibility
- **Hooks**: Business logic is separated into custom hooks
- **Types**: TypeScript interfaces ensure type safety
- **Styling**: Tailwind CSS provides consistent design system

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the GitHub repository.
