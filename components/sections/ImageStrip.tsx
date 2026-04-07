import Image from "next/image";

export default function ImageStrip() {
  return (
    <div className="w-full h-[120px] md:h-[140px] relative overflow-hidden">
      <Image
        src="/images/steel-rebar.jpg"
        alt=""
        fill
        className="object-cover saturate-[0.7] brightness-[0.85]"
        sizes="100vw"
        quality={80}
      />
      {/* Warm tint overlay to match palette */}
      <div className="absolute inset-0 bg-[#1A1715]/10 mix-blend-multiply" />
    </div>
  );
}
