export default function Button({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <button className="bg-[#87212E] text-white font-inter font-medium text-[12px] uppercase leading-[1.5] px-6 py-3">
      {children}
    </button>
  );
}
