import { useState, type ComponentProps } from "react";

export function BlogCover({ src, ...props }: ComponentProps<"img">) {
  const [failed, setFailed] = useState<string>();
  const source = src && failed !== src ? src : "/og.jpg";
  // An SSR image can fail before React attaches the error listener.
  return (
    <img
      {...props}
      src={source}
      ref={(image) => {
        if (image?.complete && !image.naturalWidth && source !== "/og.jpg") setFailed(src);
      }}
      onError={() => setFailed(src)}
    />
  );
}
