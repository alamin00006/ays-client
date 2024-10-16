import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "All in fair ltd",
  description:
    "With a view to setting a new benchmark in the facilities management service industry, All in Fair Ltd was founded with a workforce which will go beyond the need of the clients, this facilities management company is eyeing to redefine service standards in this sector. services rendered by All in Fair Ltd are tailored as per requirements of the clients. we take pride in providing efficient and top-notch services by offering the best value for our client's money.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
