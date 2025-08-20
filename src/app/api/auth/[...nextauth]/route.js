import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import User from "model/User";
import { verifyPassword } from "utils/auth";
import connectDB from "utils/connectedDB";

export const authOptions = {
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await connectDB();
        const { email, password } = credentials;

        if (!email || !password) {
          console.log("ایمیل و پسورد ضروری است");
          throw new Error("Email and password is required");
        }
        const user = await User.findOne({ email });
        if (!user) {
          console.log("User not found");
          throw new Error("User not found");
        }
        const isValid = await verifyPassword(password, user.password);
        if (!isValid) {
          console.log("Invalid credentials");
          throw new Error("Invalid credentials");
        }
        console.log("user authenticated", user.email);
        return { id: user._id.toString(), email: user.email };
      },
    }),
  ],
  pages: {
    signIn: "/signin",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
