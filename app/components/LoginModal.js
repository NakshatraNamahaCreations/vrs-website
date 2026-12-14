"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  HiXMark,
  HiOutlineEnvelope,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiCheck,
  HiArrowRightCircle,
} from "react-icons/hi2";
import { login } from "../lib/auth";
import styles from "./LoginModal.module.css";

export default function LoginModal({ open, onClose, onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // reset on close
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setEmail("");
        setPassword("");
        setShowPassword(false);
        setLoading(false);
        setSuccess(false);
        setError("");
      }, 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  // esc + lock scroll
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    const trimmed = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Enter your password.");
      return;
    }
    setLoading(true);
    try {
      await login(trimmed, password);
      setSuccess(true);
      setTimeout(() => onClose(), 1200);
    } catch (err) {
      setError(err.message || "Couldn't sign you in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const goToSignup = () => {
    onClose();
    // Give the close animation a beat before opening the sibling modal so
    // the transition doesn't stack visually.
    setTimeout(() => onSwitchToSignup?.(), 260);
  };

  if (!open || !mounted) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label="Log in">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Close">
          <HiXMark />
        </button>

        {/* header */}
        <div className={styles.header}>
          <div className={styles.logo}>
            <span className={styles.logoMark}>VRS</span>
          </div>
          <div>
            <b>VRS Water Purifiers</b>
            <span>Welcome back</span>
          </div>
        </div>

        {/* body */}
        {success ? (
          <div className={styles.success}>
            <div className={styles.successBadge}>
              <HiCheck />
            </div>
            <b>Signed in</b>
            <p>Welcome back to VRS Water Purifiers.</p>
          </div>
        ) : (
          <form onSubmit={submit} className={styles.body}>
            <div>
              <h3>Log in to your account</h3>
              <p>Enter your email and password to continue.</p>
            </div>

            <label className={styles.field}>
              <span>Email address</span>
              <div className={styles.inputWrap}>
                <HiOutlineEnvelope className={styles.inputIcon} />
                <input
                  type="email"
                  autoComplete="email"
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
            </label>

            <label className={styles.field}>
              <span>Password</span>
              <div className={styles.inputWrap}>
                <HiOutlineLockClosed className={styles.inputIcon} />
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                />
                <button
                  type="button"
                  className={styles.inputAction}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
                </button>
              </div>
            </label>

            {error && <span className={styles.error}>{error}</span>}

            <button type="submit" className={styles.submit} disabled={loading}>
              {loading ? "Signing in…" : (<><HiArrowRightCircle /> Log in</>)}
            </button>

            <div className={styles.switchRow}>
              <span>New to VRS?</span>
              <button type="button" className={styles.switchBtn} onClick={goToSignup}>
                Create an account
              </button>
            </div>
          </form>
        )}

        <p className={styles.terms}>
          By continuing, you agree to our <a href="#terms">Terms</a> &amp; <a href="#privacy">Privacy Policy</a>.
        </p>
      </div>
    </div>,
    document.body
  );
}
