import type { Metadata } from 'next';
import { Barlow_Condensed, Manrope } from 'next/font/google';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gowsalya Ganesan | AI & Data Science Portfolio',
  description:
    'Portfolio of Gowsalya Ganesan, an Artificial Intelligence and Data Science graduate exploring Machine Learning, Deep Learning, NLP and intelligent applications.',
  openGraph: {
    title: 'Gowsalya Ganesan | AI & Data Science Portfolio',
    description:
      'Portfolio of Gowsalya Ganesan, an Artificial Intelligence and Data Science graduate exploring Machine Learning, Deep Learning, NLP and intelligent applications.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${barlowCondensed.variable} ${manrope.variable}`}
    >
      <body className="bg-[#08080D] text-[#F5F3FA] antialiased selection:bg-[#8B5CF6]/30 selection:text-[#F5F3FA]">
        {children}
      </body>
    </html>
  );
}
