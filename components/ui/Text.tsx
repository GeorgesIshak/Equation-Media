export default function Text({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className="text-white font-mont font-semibold text-[15px] leading-[1] tracking-[-0.02em]">
      {children}
    </p>
  );
}
