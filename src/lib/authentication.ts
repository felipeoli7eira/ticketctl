import { PrismaAdapter } from '@auth/prisma-adapter'
import GoogleProvider from 'next-auth/providers/google'
import { AuthOptions } from 'next-auth'

import prismaClientConfig from '@/lib/prisma'

export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prismaClientConfig),
  debug: true,
  providers: [
    GoogleProvider({
      clientId: process.env.NEXTAUTH_GOOGLE_PROVIDER_CLIENT_ID!,
      clientSecret: process.env.NEXTAUTH_GOOGLE_PROVIDER_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, token, user }) {
      console.clear()
      console.log("callbacks.session: ", { session, token, user })

      session.user = { ...session.user, id: user.id } as {
        id: string;
        name: string;
        email: string;
        image?: string | null | undefined;
      }

      return session
    }
  }
  //   theme: {
  //     colorScheme: 'auto',
  //   },
  //   pages: {
  //     signIn: '/auth/signin',
  //   },
}
