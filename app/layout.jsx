import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: "Garuda Travelz",
  description: "Gateway to Thailand !",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <Header></Header>
          <main className="flex-1">
            {children}
          </main>
          <Footer></Footer>
        </div>
      </body>
    </html>
  );
}
