import { motion } from "framer-motion";

export function AnimatedBackground() {
  // Ultra-minimal static background to save bandwidth (480p quality equivalent)
  return (
    <div className="fixed inset-0 -z-10 bg-black overflow-hidden pointer-events-none">
      {/* Static very low opacity gradient instead of animated blobs */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,#3b82f6_0%,transparent_50%)]" />
    </div>
  );
}
