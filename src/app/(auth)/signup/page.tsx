import { SignIn } from "@clerk/nextjs";
import React from "react";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="rounded-xl shadow-2xl bg-white dark:bg-zinc-900 p-6 w-[90%] max-w-md border border-border">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight">
            Welcome to NyayraAI
          </h1>
          <p className="text-sm text-muted-foreground">
            Please login to continue
          </p>
        </div>

        {/* Clerk SignIn component inside custom wrapper */}
        <SignIn
          appearance={{
            elements: {
              card: "shadow-none border-none",
              headerTitle: "hidden", // Hide default heading
              headerSubtitle: "hidden", // Hide subtitle
              socialButtonsBlockButton:
                "bg-primary hover:bg-primary/90 text-white",
              formButtonPrimary: "bg-primary hover:bg-primary/90",
            },
          }}
        />

        {/* Show Dev warning only if NODE_ENV === development */}
        {process.env.NODE_ENV === "development" && (
          <div className="mt-4 text-xs text-orange-600 text-center">
            ⚠ You are in <strong>Development Mode</strong>
          </div>
        )}
      </div>
    </div>
  );
}
