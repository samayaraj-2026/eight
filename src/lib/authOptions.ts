
// src/lib/authOptions.ts

import CredentialsProvider from "next-auth/providers/credentials";
import { NextAuthOptions } from "next-auth";

interface StaticUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

const USERS: StaticUser[] = [
  { id: "1", name: "Admin User", email: "admin@example.com", password: "admin123" },
  { id: "2", name: "John Doe",   email: "user@example.com",  password: "user123"  },
];

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email:    { label: "Email",    type: "email",    placeholder: "user@example.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        const user = USERS.find(
          (u) => u.email === credentials.email && u.password === credentials.password
        );

        if (user) return { id: user.id, name: user.name, email: user.email };
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
