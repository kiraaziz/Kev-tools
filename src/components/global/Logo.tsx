import { Link } from "@tanstack/react-router";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center justify-center gap-1">
      <img src="/logo.webp" className="w-8" />
      <h1>Kev Tools</h1>
      <span className="text-xs mx-1 text-foreground/70">{import.meta.env.VITE_VERSION}</span>
    </Link>
  )
}
