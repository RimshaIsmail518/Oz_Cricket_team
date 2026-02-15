import Image from "next/image";

interface PartnerCardProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant?: "default" | "media";
}

export default function PartnerCard({
  src,
  alt,
  width,
  height,
  variant = "default",
}: PartnerCardProps) {
  const isMedia = variant === "media";

  return (
    <div
      className={`
        flex items-center justify-center
        border border-dashed
        ${isMedia 
          ? "w-[200px] h-[100px] rounded-[15px]" 
          : "w-[200px] h-[200px] rounded-[25px]"}
      `}
      style={{
        borderWidth: "1px",
        borderColor: "rgba(227,164,62,0.65)", // #E3A43E at 65%
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="object-contain"
      />
    </div>
  );
}
