// app/[transport]/route.ts
import { verifyClerkToken } from '@clerk/mcp-tools/next'
import { auth, clerkClient } from '@clerk/nextjs/server'
import { createMcpHandler, experimental_withMcpAuth as withMcpAuth } from '@vercel/mcp-adapter'
import { getUserBookmarks, createUserBookmark } from '@/lib/bookmark-utils'
import { CreateBookmarkData } from '@/types/bookmark'

const clerk = await clerkClient()

const handler = createMcpHandler((server) => {
  // Get Clerk user data
  server.tool(
    'get-clerk-user-data',
    'Gets data about the Clerk user that authorized this request',
    {},
    async (_, { authInfo }) => {
      const userId = authInfo!.extra!.userId! as string
      const userData = await clerk.users.getUser(userId)
      return {
        content: [{ type: 'text', text: JSON.stringify(userData) }],
      }
    },
  )

  // Get user's bookmarks
  server.tool(
    'get-user-bookmarks',
    'Gets all bookmarks for the authenticated user',
    {},
    async (_, { authInfo }) => {
      try {
        const userId = authInfo!.extra!.userId! as string
        const bookmarks = await getUserBookmarks(userId)
        return {
          content: [{ type: 'text', text: JSON.stringify(bookmarks) }],
        }
      } catch (error) {
        return {
          content: [{ 
            type: 'text', 
            text: `Error fetching bookmarks: ${error instanceof Error ? error.message : 'Unknown error'}` 
          }],
        }
      }
    },
  )
})

const authHandler = withMcpAuth(
  handler,
  async (_, token) => {
    const clerkAuth = await auth({ acceptsToken: 'oauth_token' })
    return verifyClerkToken(clerkAuth, token)
  },
  {
    required: true,
    resourceMetadataPath: '/.well-known/oauth-protected-resource/mcp',
  },
)

export { authHandler as GET, authHandler as POST }