import { Inter, Noto_Sans_Telugu } from 'next/font/google'
import "./globals.css";
import { LanguageProvider } from '../components/LanguageContext';
import Navbar from '../components/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const notoSansTelugu = Noto_Sans_Telugu({ subsets: ['telugu'], variable: '--font-telugu' })

export const metadata = {
  title: "Sarpanch Election 2025",
  description: "Vote for Progress - Village Election 2025",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${notoSansTelugu.variable}`}>
        <LanguageProvider>
          <Navbar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}