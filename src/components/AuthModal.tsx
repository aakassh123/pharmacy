"use client";

import { useState } from "react";
import { X, ArrowRight, CheckCircle2 } from "lucide-react";

export function AuthModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#182119]/35 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-[28px] bg-white p-7 shadow-[0_24px_60px_rgba(20,30,20,0.18)] border border-[#e7eae7]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f5f4] text-[#556157] hover:bg-[#eaecea] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#1e271f]">
          {mode === "login" ? "Welcome back" : "Create your CityCare Pharmacy account"}
        </h3>
        <p className="mt-1.5 text-[13.5px] text-[#6a746b]">
          {mode === "login"
            ? "Sign in to manage prescriptions, refills, and consultations."
            : "Start managing medications and doorstep delivery in seconds."}
        </p>

        {submitted ? (
          <div className="mt-6 rounded-2xl bg-[#f3faee] border border-[#d6efc8] p-5 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-[#59c224]" />
            <p className="mt-2.5 text-[14px] font-semibold text-[#1e271f]">
              Check your inbox
            </p>
            <p className="mt-1 text-[12.5px] text-[#5d685e]">
              We sent a secure link to <span className="font-medium">{email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 rounded-full bg-[#1e271f] px-5 py-2 text-[13px] font-medium text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubmitted(true);
            }}
          >
            <div>
              <label className="block text-[12.5px] font-medium text-[#3c483d] mb-1.5">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-full border border-[#dce1dc] bg-[#fafbfa] px-4 py-2.5 text-[13.5px] text-[#1e271f] outline-none focus:border-[#64c828] focus:bg-white transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-full py-3 text-[13.5px] font-medium text-white bg-gradient-to-b from-[#ffc342] to-[#ff9f24] shadow-[0_6px_18px_rgba(255,165,38,0.32)] hover:brightness-[1.03] transition-all cursor-pointer"
            >
              <span>{mode === "login" ? "Continue with Email" : "Create Account"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        <p className="mt-5 text-center text-[12.5px] text-[#6d776e]">
          {mode === "login" ? "New to CityCare Pharmacy?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMode(mode === "login" ? "register" : "login");
            }}
            className="font-semibold text-[#54b822] hover:underline cursor-pointer"
          >
            {mode === "login" ? "Register" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
