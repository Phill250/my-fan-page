import Link from "next/link";

export default function Nav() {
  return (
    <nav style={{ display: "flex", gap: "16px", marginBottom: "1rem" }}>
      <Link style={{ color: "#f1f1f6", fontWeight: "bold" }}href="/">Home</Link>
      <Link style={{ color: "#f3f2f8", fontWeight: "bold" }}href="/about">About</Link>
    </nav>
  );
}