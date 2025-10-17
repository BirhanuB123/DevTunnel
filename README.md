# DevTunnel - Developer Communication Platform

A real-time communication platform built for developers, featuring chat rooms, code snippet sharing with syntax highlighting, and seamless collaboration.

## Features

- 🔐 **Authentication** - GitHub OAuth and email/password sign-in
- 💬 **Real-time Messaging** - Instant message delivery using Supabase Realtime
- 🏠 **Room-based Chat** - Create public/private rooms and invite teammates
- 💻 **Code Snippets** - Share code with syntax highlighting (100+ languages)
- 👥 **Presence Indicators** - See who's online in each room
- 🔍 **Message History** - Persistent chat history with infinite scroll
- 🔗 **Invite Links** - Share unique invite codes to join rooms

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Realtime + Auth)
- **Styling**: Tailwind CSS
- **Code Highlighting**: react-syntax-highlighter

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account ([sign up free](https://supabase.com))

### Setup

1. **Clone and install dependencies:**

```bash
npm install
```

2. **Create a Supabase project:**

   - Go to [https://app.supabase.com](https://app.supabase.com)
   - Create a new project
   - Wait for the database to be ready

3. **Set up the database schema:**

   - In your Supabase project, go to the SQL Editor
   - Copy the contents of `supabase/schema.sql`
   - Run the SQL to create tables, policies, and triggers

4. **Configure environment variables:**

   - Copy `.env.local.example` to `.env.local`
   - Get your Supabase URL and anon key from Project Settings > API
   - Update `.env.local` with your credentials:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

5. **Enable GitHub OAuth (optional):**

   - In Supabase: Authentication > Providers > GitHub
   - Create a GitHub OAuth App
   - Add the callback URL and credentials to Supabase

6. **Run the development server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Usage

### Creating a Room

1. Sign in with GitHub or email
2. Click "Create Room" from the dashboard
3. Enter a room name and choose public/private
4. Share the invite code with teammates

### Joining a Room

1. Click "Join Room" from the dashboard
2. Enter the invite code you received
3. Start chatting!

### Sending Code Snippets

1. In the message composer, click the code icon
2. Paste your code
3. Select the programming language
4. Send - the code will be syntax highlighted for everyone

## Project Structure

```
devtunnel/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Auth-related pages
│   ├── rooms/             # Room pages
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── auth/             # Auth components
│   ├── room/             # Room & messaging components
│   └── ui/               # Reusable UI components
├── lib/                  # Utilities and configurations
│   ├── supabase/         # Supabase client setup
│   └── types.ts          # TypeScript types
└── supabase/
    └── schema.sql        # Database schema

```

## Database Schema

- **users** - User profiles (extends Supabase auth)
- **rooms** - Chat rooms
- **room_members** - Room membership (many-to-many)
- **messages** - Chat messages

All tables use Row-Level Security (RLS) for data protection.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
