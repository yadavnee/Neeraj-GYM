import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Chatbot from "../components/Chatbot";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neeraj Gym | 3D Fitness & Training Studio",
  description: "Full-stack gym platform with interactive 3D visuals, workout planner, and Prisma member booking built by Neeraj Yadav.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Navbar />
        {children}
        <Chatbot />
        <footer className="footer-global">
          <p>
            © 2026 Neeraj Gym · Built by{" "}
            <a href="https://github.com/yadavnee" target="_blank" rel="noopener noreferrer">Neeraj Yadav</a>{" "}
            (B.Sc. CS, TCSC Mumbai · +91 84460 64681) ·{" "}
            <a href="https://www.linkedin.com/in/neeraj-yadav-a53a84458/" target="_blank" rel="noopener noreferrer">LinkedIn</a> ·{" "}
            <a href="mailto:neerajjyadavv11@gmail.com">neerajjyadavv11@gmail.com</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
