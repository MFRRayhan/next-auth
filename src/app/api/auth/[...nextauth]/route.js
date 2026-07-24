import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";

const userList = [
  { name: "Sabid", password: 1234 },
  { name: "Ratul", password: 5678 },
  { name: "Rishan", password: 9012 },
];

export const authOptions = {
  // Configure one or more authentication providers
  providers: [
    // ...add more providers here
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: {
          label: "Username",
          type: "text",
          placeholder: "Enter your full name",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter your password",
        },
        secretCode: {
          label: "Secret Code",
          type: "number",
          placeholder: "Enter your secret code",
        },
      },
      async authorize(credentials, req) {
        const { username, password, secretCode } = credentials;
        // TODO: implement my own LOGIC
        return null;
      },
    }),
  ],
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
