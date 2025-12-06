import type { Metadata } from "next";
import { Press_Start_2P, Inter } from "next/font/google";
import "./globals.css";
import { Heart } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";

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
        <div className="flex-grow">
          {children}
        </div>

        <footer className="border-t-4 border-gray-800 bg-black py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
            
            <div className="flex justify-center pb-4">
              <a 
                href="https://ko-fi.com/sergiovf0" 
                target="_blank" 
                rel="noopener noreferrer"
                className="
                  group flex items-center gap-2 
                  
                  /* ESTILO CLARO: Fondo blanco, texto negro */
                  bg-white text-black border-2 border-white
                  
                  px-4 py-2 
                  font-pixel text-[10px] md:text-xs 
                  transition-all duration-200 
                  
                  hover:bg-primary hover:border-primary hover:-translate-y-1 hover:shadow-[0_4px_0_rgba(100,100,100,0.5)]
                  cursor-pointer
                "
              >
                <Heart size={14} className="text-red-600 animate-pulse" />
                <span className="font-bold">Cafecito</span>
              </a>
            </div>

            <p className="font-pixel text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">
              Pokémon Twitch Cup 4 Fan Site
            </p>
            <p className="text-[10px] text-gray-700 font-mono pt-4">
              Todas las imágenes y marcas pertenecen a sus respectivos dueños.
            </p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}