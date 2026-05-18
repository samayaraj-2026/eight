// ============================================================
// src/app/components/Button.tsx
// ============================================================
"use client";

import { useRouter } from "next/navigation";

export default function BackButton(): React.ReactElement {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="m-4 px-4 py-2 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold rounded-xl transition text-sm shadow-sm"
    >
      ← Go Back
    </button>
  );
}
