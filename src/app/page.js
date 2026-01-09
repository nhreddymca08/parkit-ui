import ProtectedRoute from "@/components/ProtectedRoute";
import HomeContent from "@/components/HomeContent";

export default function HomePage() {
  return (
    <ProtectedRoute>
      <HomeContent />
    </ProtectedRoute>
  );
}
