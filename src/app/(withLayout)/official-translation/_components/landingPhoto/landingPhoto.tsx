import Image from "next/image";
import { LandingPhotoProps } from "./landingPhoto.type";

export default function LandingPhoto({ photo, sizes, className }: LandingPhotoProps) {
	if (!photo.ready) return null;

	const isPortrait = photo.height > photo.width;

	return (
		<figure className={`w-full ${isPortrait ? "max-w-[420px] mx-auto" : ""} ${className ?? ""}`}>
			<Image
				src={photo.path}
				alt={photo.alt}
				width={photo.width}
				height={photo.height}
				sizes={sizes}
				className={`w-full h-auto object-cover rounded-[inherit] ${isPortrait ? "border border-neutral-100" : ""}`}
			/>
			{photo.caption && <figcaption className="mt-3 px-2 text-xs leading-6 text-neutral-500 text-center">{photo.caption}</figcaption>}
		</figure>
	);
}
