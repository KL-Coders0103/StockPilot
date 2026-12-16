// frontend/src/components/ui/SkeletonLoader.tsx
import React from "react";

export interface SkeletonLoaderProps {
  width?: string;
  height?: string;
  radius?: "sm" | "md" | "lg" | "full";
  className?: string;
}

/**
 * Shimmer placeholder for loading states.
 * Use inside DataTable loading rows or standalone while data fetches.
 */
export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  width = "100%",
  height = "1rem",
  radius = "sm",
  className = "",
}) => (
  <span
    className={`sp-skeleton sp-skeleton--${radius} ${className}`}
    style={{ width, height }}
    aria-hidden="true"
  />
);

export default SkeletonLoader;
