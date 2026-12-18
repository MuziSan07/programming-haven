import { Figtree, IBM_Plex_Mono } from "next/font/google";
import { AuthProvider } from "@/lib/auth";
import { THEME_BOOT_SCRIPT } from "@/lib/themeBoot";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata = {
  title: {
    default: "Programmers Heaven: practise every round of a developer hiring process",
    template: "%s · Programmers Heaven",
  },
  description:
    "Practise coding tests, voice interviews and take home projects, then apply for jobs and get vetted.",
  applicationName: "Programmers Heaven",
  appleWebApp: { capable: true, title: "Programmers Heaven", statusBarStyle: "black-translucent" },
};

export const viewport = {
  themeColor: "#0C1D4A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="navy" suppressHydrationWarning
      className={`${figtree.variable} ${plexMono.variable} h-full antialiased`}>
      <head>
        {/* Apply the saved theme before the first paint so the page never flashes the wrong colours */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
