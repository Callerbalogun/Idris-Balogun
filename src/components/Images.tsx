import { ImageKitProvider } from "@imagekit/react";
import type { ReactNode } from "react";

interface imagesProp {
  children: ReactNode;
}
const Images: React.FC<imagesProp> = ({ children }) => {
  return (
    <ImageKitProvider urlEndpoint={import.meta.env.VITE_IMAGEKITENDPOINT}>
      {children}
    </ImageKitProvider>
  );
};

export default Images;
