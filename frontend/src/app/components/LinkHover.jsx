import Link from "next/link";

function LinkHover({ href, label }) {
  return (
    <Link className="cursor-pointer no-underline hover:underline" href={href}>
      {label}
    </Link>
  );
}

export default LinkHover;
