"use client";

import { useState } from "react";

// Shared submit handler for the site's inquiry/application forms.
// Posts JSON to the given API route and tracks idle/submitting/success/error state.
export function useFormSubmit(endpoint) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function submit(data) {
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || "제출 중 오류가 발생했습니다.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "제출 중 오류가 발생했습니다.");
    }
  }

  function reset() {
    setStatus("idle");
    setError("");
  }

  return { status, error, submit, reset };
}
