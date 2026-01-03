import Credentials from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const { email, password } = credentials;

        // Dummy user for testing
        if (email === "salaudeenmonsurdeen@gmail.com" && password === "maleek") {
          return { id: 1, name: "Salaudeen Monsurdeen", email };
        }

        return null; // invalid credentials
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
};
