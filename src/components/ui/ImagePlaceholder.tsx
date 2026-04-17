type Props = {
  src: string;
  alt: string;
  accentColor?: string;
  className?: string;
};

export function ImagePlaceholder({ src, alt, accentColor = '#5956C8', className = '' }: Props) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 ${className}`}
      style={{ backgroundColor: `${accentColor}20` }}
      role="img"
      aria-label={alt}
    >
      <div
        className="w-10 h-10 rounded-xl opacity-40"
        style={{ backgroundColor: accentColor }}
      />
      <span className="text-[10px] font-mono text-text-muted opacity-60 text-center px-2 break-all">{src}</span>
    </div>
  );
}
