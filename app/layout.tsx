import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Grade Drop Predictor – Predict Which Students Will Fail Before Midterms",
  description: "Analyzes assignment patterns, attendance, and engagement to identify at-risk students early. Built for teachers, advisors, and administrators."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8efa6738-c01f-4176-907e-6faa626bcd85"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
