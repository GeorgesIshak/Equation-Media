export default function Heading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h2 className="text-[#87212E] font-mont font-black text-[48px]">
      {children}
    </h2>
  );
}
