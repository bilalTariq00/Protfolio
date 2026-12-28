import Image from "next/image";

export default function Monitor({ image, alt, sizes = "(max-width: 900px) 92vw, 56vw" }) {
  return (
    <div className="monitor">
      <div className="screen">
        <Image src={`/work/${image}.webp`} alt={alt} width={1440} height={900} sizes={sizes} />
      </div>
      <div className="stand" aria-hidden="true" />
    </div>
  );
}
