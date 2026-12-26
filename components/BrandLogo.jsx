import Link from "next/link";

export default function BrandLogo({
  href = "/",
  subtitle,
  className = "",
}) {
  return (
    <Link
      href={href}
      aria-label="Go to home"
      className={`flex items-center gap-3 ${className}`}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange-600 text-sm font-bold text-white">
        UM
      </span>
      <span className="leading-tight">
        <span className="block font-semibold tracking-tight">UserManager</span>
        {subtitle && (
          <span className="block text-xs font-normal text-zinc-500">
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  );
}
