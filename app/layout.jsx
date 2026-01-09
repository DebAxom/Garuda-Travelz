import "./globals.css";
import Header from "@/components/header";

export const metadata = {
  title: "Garuda Travelz",
  description: "Gateway to Thailand !",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header></Header>
        {children}
      </body>
    </html>
  );
}
