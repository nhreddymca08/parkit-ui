import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Header from "@/components/Header";

export const metadata = {
  title: "ParkIt UI",
  description: "Parking Garage Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Header />
          <main style={{ padding: "16px" }}>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
