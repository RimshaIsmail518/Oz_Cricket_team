import Image from "next/image";

interface StoreCardProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export default function StoreCard({
  src,
  alt,
  width,
  height,
}: StoreCardProps) {
  return (
    <div
      className="group flex flex-col items-center justify-between
                 w-[370px] h-[500px]
                 rounded-[54px]
                 bg-[#F1F1F1]
                 border border-dashed
                 p-10
                 transition-transform duration-300 ease-out
                 hover:-translate-y-1 hover:shadow-xl"
      style={{
        borderWidth: "2px",
        borderColor: "#C0C0C0",
      }}
    >
      <div className="flex items-center justify-center flex-1">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="object-contain transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>

      <div className="text-center mt-6 px-6 ">
  <h3 className="font-semibold text-lg whitespace-nowrap">
    OZ CRICKET JERSEY RED BLACK
  </h3>

  <p className="text-sm text-gray-500 ">
    Official Kit – PSL 11
  </p>
</div>

    </div>
  );
}
