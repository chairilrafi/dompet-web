export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2 text-lg font-semibold tracking-tight">
      <img src="/logo.svg" alt="Logo Dompet" width={size} height={size} />
      dompet
    </span>
  )
}
