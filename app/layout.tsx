import type { Metadata } from "next";
import { Press_Start_2P, Inter } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({ 
  weight: "400", 
  subsets: ["latin"],
  variable: "--font-pixel"
});

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "PKT Cup Clips",
  description: "La mejor colección de clips de la Twitch Cup 4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} ${pressStart.variable} bg-[#0f0f13] antialiased flex flex-col min-h-screen`}>
        {/* El children (contenido principal) debe crecer para empujar el footer */}
        <div className="flex-grow">
          {children}
        </div>

        {/* --- FOOTER NUEVO --- */}
        <footer className="border-t-4 border-gray-800 bg-black py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
            <p className="font-pixel text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">
              Pokémon Twitch Cup 4 Fan Site
            </p>
            <p className="text-[10px] text-gray-700 font-mono pt-4">
              Todas las imágenes y marcas pertenecen a sus respectivos dueños.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}