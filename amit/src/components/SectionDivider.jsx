export default function SectionDivider({ label }) {
  return (
    <div className="flex flex-col items-center justify-center py-8 px-4">
      <div className="flex items-center w-full max-w-md gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#c9a227]/60 to-[#c9a227]" />
        <svg width="24" height="24" viewBox="0 0 24 24" className="text-[#c9a227] shrink-0">
          <path
            fill="currentColor"
            d="M12,2 C12,2 8,8 8,12 C8,16 12,22 12,22 C12,22 16,16 16,12 C16,8 12,2 12,2 M12,6 C12,6 10,10 10,12 C10,14 12,18 12,18 C12,18 14,14 14,12 C14,10 12,6 12,6"
          />
        </svg>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#c9a227]/60 to-[#c9a227]" />
      </div>
      {label && (
        <p className="font-serif text-xs uppercase tracking-[0.35em] text-[#8b6914] mt-3">{label}</p>
      )}
    </div>
  )
}
