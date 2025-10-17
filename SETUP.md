# DevTunnel Setup Guide

This guide will walk you through setting up DevTunnel on your local machine and deploying it to production.

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- A Supabase account (free tier works great)
- Git

## Step 1: Install Dependencies

Dependencies are already installed if you just created this project. If not:

```bash
npm install
```

## Step 2: Set Up Supabase

### 2.1 Create a Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Click "New Project"
3. Fill in your project details:
   - **Name**: DevTunnel (or whatever you prefer)
   - **Database Password**: Choose a strong password
   - **Region**: Select the closest region to your users
4. Click "Create new project" and wait for the database to be provisioned (takes 1-2 minutes)

### 2.2 Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor** (in the left sidebar)
2. Click "New Query"
3. Open the file `supabase/schema.sql` in this project
4. Copy the entire contents and paste it into the SQL Editor
5. Click "Run" or press Ctrl/Cmd + Enter
6. You should see "Success. No rows returned"

This creates all the necessary tables, indexes, row-level security policies, and triggers.

### 2.3 Get Your API Keys

1. In Supabase, go to **Project Settings** (gear icon in bottom left)
2. Click on **API** in the left menu
3. Copy these two values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

## Step 3: Configure Environment Variables

1. Create a file named `.env.local` in the `devtunnel` directory
2. Add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

⚠️ **Important**: Never commit `.env.local` to version control! It's already in `.gitignore`.

## Step 4: Enable GitHub OAuth (Optional but Recommended)

### 4.1 Create a GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in:
   - **Application name**: DevTunnel
   - **Homepage URL**: `http://localhost:3000` (for development)
   - **Authorization callback URL**: `https://your-project.supabase.co/auth/v1/callback` 
4. Click "Register application"
5. Copy the **Client ID**
6. Click "Generate a new client secret" and copy the **Client Secret**

### 4.2 Configure GitHub OAuth in Supabase

1. In Supabase dashboard, go to **Authentication** > **Providers**
2. Find **GitHub** in the list
3. Toggle it to **Enabled**
4. Paste your **Client ID** and **Client Secret**
5. Click "Save"

For production, you'll need to:
- Create a separate GitHub OAuth app with your production URL
- Update the callback URL to use your production domain

## Step 5: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 6: Test the Application

### Create an Account

1. Click "Get Started" or "Sign Up"
2. Either:
   - Sign in with GitHub (if OAuth is configured)
   - Or create an account with email/password

### Create Your First Room

1. After signing in, you'll see the dashboard
2. Click "Create Room"
3. Enter a room name (e.g., "My First Room")
4. Optionally check "Make this room private"
5. Click "Create"

### Invite Someone

1. In the room, you'll see the invite code at the top
2. Click "Copy" to copy the code
3. Share it with a teammate
4. They can click "Join Room" from the dashboard and paste the code

### Send Messages

1. Type a message in the composer at the bottom
2. Press Enter to send
3. Messages appear in real-time for all room members

### Share Code

1. Click the code icon (`</>`) in the message composer
2. Paste your code
3. Select the programming language from the dropdown
4. Click the send button
5. The code will be displayed with syntax highlighting

## Troubleshooting

### "Not authenticated" errors

- Make sure you're signed in
- Check that your `.env.local` has the correct Supabase credentials
- Try signing out and signing in again

### Messages not appearing in real-time

- Check your browser console for errors
- Verify that Supabase Realtime is enabled (it should be by default)
- Make sure you're not blocking WebSocket connections

### "Invalid invite code"

- Codes are case-sensitive
- Make sure you copied the entire code
- The room might have been deleted

### Build errors

```bash
# Clear Next.js cache and rebuild
rm -rf .next
npm run dev
```

## Deploying to Production

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables in Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy!

### Option 2: Other Platforms

DevTunnel can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- Fly.io
- AWS Amplify

Just make sure to:
1. Set the environment variables
2. Use Node.js 18+
3. Build command: `npm run build`
4. Start command: `npm start`

## Next Steps

- **Add more features**: Message editing, reactions, file uploads
- **Integrate webhooks**: Connect GitHub, GitLab, or CI/CD tools
- **Customize UI**: Update colors, fonts, and styling in `globals.css`
- **Add analytics**: Track usage with Vercel Analytics or similar
- **Enable email confirmations**: Configure email settings in Supabase

## Security Notes

- Always use environment variables for sensitive data
- Never commit API keys or secrets to version control
- Enable Row Level Security (RLS) is already set up in the schema
- For production, consider adding rate limiting
- Review Supabase security settings before going live

## Support

If you run into issues:
1. Check the [Supabase docs](https://supabase.com/docs)
2. Check the [Next.js docs](https://nextjs.org/docs)
3. Open an issue on GitHub

---

**Enjoy building with DevTunnel! 🚀**

