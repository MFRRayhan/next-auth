import NextAuth from "next-auth";

import { authOptions } from "@/app/lib/authOptions";

// const users = [
//   { name: "Sabid", password: 1234 },
//   { name: "Ratul", password: 5678 },
//   { name: "Rishan", password: 9012 },
// ];

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
