import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connect } from "@/app/lib/dbConnect";

const users = [
  { name: "Sabid", password: 1234 },
  { name: "Ratul", password: 5678 },
  { name: "Rishan", password: 9012 },
];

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
        const usersCollection = connect("users");
        const user = await usersCollection.findOne({ email });

        if (!user) return null;

        const isPasswordOk = await bcrypt.compare(password, user?.password);

        if (isPasswordOk) {
          return user;
        }

        return null;
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      return true;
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
