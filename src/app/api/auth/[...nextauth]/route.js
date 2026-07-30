import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import bcrypt from "bcryptjs";
import { connect } from "@/app/lib/dbConnect";

const users = [
  { name: "Sabid", password: 1234 },
  { name: "Ratul", password: 5678 },
  { name: "Rishan", password: 9012 },
];

const usersCollection = connect("users");

export const authOptions = {
  // Configure one or more authentication providers
  providers: [
    // ...add more providers here
    CredentialsProvider({
      name: "Email & Password",

      credentials: {
        email: {
          label: "E-mail",
          type: "email",
          placeholder: "Enter your email",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter your password",
        },
      },

      async authorize(credentials, req) {
        const { email, password } = credentials;
        const user = await usersCollection.findOne({ email });

        if (!user) return null;

        const isPasswordOk = await bcrypt.compare(password, user?.password);

        if (isPasswordOk) {
          return user;
        }

        return null;
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],

  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      try {
        if (!user?.email) {
          return false;
        }

        const existingUser = await usersCollection.findOne({
          email: user.email,
        });

        if (!existingUser) {
          await usersCollection.insertOne({
            ...user,
            provider: account.provider,
            providerAccountId: account.providerAccountId,
            role: "user",
            createdAt: new Date().toISOString(),
          });
        }

        return true;
      } catch (error) {
        console.error("Sign-in callback error:", error);
        return false;
      }
    },
    // async redirect({ url, baseUrl }) {
    //   return baseUrl;
    // },
    async session({ session, token, user }) {
      if (token) {
        session.role = token.role;
      }

      return session;
    },
    async jwt({ token, user, account, profile, isNewUser }) {
      if (user) {
        token.email = user.email;
        token.role = user.role;
      }

      return token;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
