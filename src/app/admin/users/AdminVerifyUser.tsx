"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function AdminVerifyUser({
  userId,
  isVerified,
}: {
  userId: string;
  isVerified: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: userId, isVerified: !isVerified }),
    });

    if (res.ok) {
      toast.success(isVerified ? "User unverified" : "User verified!");
      router.refresh();
    } else {
      toast.error("Failed to update");
    }
    setLoading(false);
  };

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors disabled:opacity-50 ${
        isVerified
          ? "bg-red-50 text-red-600 hover:bg-red-100"
          : "bg-green-50 text-green-700 hover:bg-green-100"
      }`}
    >
      {isVerified ? "Revoke" : "Verify"}
    </button>
  );
}
