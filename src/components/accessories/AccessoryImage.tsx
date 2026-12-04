import Image from "next/image";
import type { Accessory } from "./data";

/**
 * An accessory's lead photo, filling its (positioned) parent: photos on their own backdrop fill the frame;
 * cut-outs sit whole on white.
 */
export function AccessoryImage({ accessory: a, sizes }: { accessory: Accessory; sizes: string }) {
  return (
    <div className="absolute inset-0 bg-white">
      <Image
        src={a.image}
        alt={a.name}
        fill
        sizes={sizes}
        className={a.fit === "contain" ? "object-contain p-[14%]" : "object-cover"}
      />
    </div>
  );
}
