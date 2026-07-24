import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";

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

        const user = users.find((singleUser) => singleUser.name === username);

        if (!user) return null;

        const isPasswordOk = user.password == password;

        if (isPasswordOk) {
          return user;
        }

        return null;
      },
    }),
  ],
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
