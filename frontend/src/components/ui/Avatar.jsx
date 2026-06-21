export function Avatar({ icon, user = false }) {
  return (
    <div
      className={`grid h-9 w-9 shrink-0 place-items-center rounded border ${
        user
          ? "border-fuchsia-300/35 bg-fuchsia-300/10 text-fuchsia-100"
          : "border-cyan-300/35 bg-cyan-300/10 text-cyan-100"
      }`}
      aria-hidden="true"
    >
      {icon}
    </div>
  );
}
