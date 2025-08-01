import Image from "next/image";

export default function ImageContainer({ children, size }) {
  return (
    <div
      className={`w-screen relative 
    ${size === "large" ? "sm:h-[500px] h-[200px]" : "sm:h-72 h-[200px]"}
  `}
    >
      <Image
      priority={true} 
        src={children}
        alt="Fondo"
        fill
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}