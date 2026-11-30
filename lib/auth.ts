import Credentials from "next-auth/providers/credentials"
import { compare } from "bcryptjs";
import  NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma" 

// Interfaces
export interface LoginFormProps {
  redirectTo: string
}

export interface LoginFormState {
    email: string,
    password: string,
    showPassword: boolean,
    isSubmitted: boolean,
    error: string
}

const { handlers, auth, signIn, signOut } = NextAuth({

    adapter: PrismaAdapter(prisma),

     session: {
      strategy: "jwt"
    },
    providers: [
      Credentials({
        credentials: {
          email: {
            label: "Email",
            type: "email"
          },
          password: {
            label: "Password",
            type: "password"
          }
        },
        // 
        async authorize(credentials) {
          if( typeof credentials?.email !== "string" || typeof credentials?.password !== "string") return null

          const email = credentials.email.trim().toLowerCase()
          const password = credentials.password

          const user = await prisma.user.findUnique({
            where: {
              email
            }
          })

          if(!user?.passwordHash) return null

          const isPasswordValid = await compare(password, user.passwordHash)

          if(!isPasswordValid) return null

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
          }
        },
      })
    ],

    callbacks: {
      async jwt({ token, user }) {
        if(user) {
          token.id = user.id
          token.role = user.role
        }

        return token
      },

      async session({ session, token }) {
        if(session.user) {
          if(token.id) {
            session.user.id = token.id
          }
              if(token.role) {
              session.user.role = token.role
          }
        }

        return session
      }
    },
})


export  { handlers, auth, signIn, signOut}