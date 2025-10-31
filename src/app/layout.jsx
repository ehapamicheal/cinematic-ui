import { Cinzel, Inter } from 'next/font/google'
import "./globals.css";

// cinzel font
const cinzel = Cinzel({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700'], 
  variable: '--font-cinzel' 
});

// inter font
const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter' 
});

// metadata
export const metadata = {
  title: "Cinematic UI",
  description: "Immersive interface inspired by Wakanda Forever",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}