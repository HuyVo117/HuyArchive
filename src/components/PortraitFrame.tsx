import { profile } from "@/content/profile";
import type { Dictionary } from "@/content/dictionaries";
import { ImageBlock } from "./ImageBlock";

export function PortraitFrame({ images, outdoor = false, additionalRole = profile.additionalRole }: { images: Dictionary["images"]; outdoor?: boolean; additionalRole?: string }) {
  if (outdoor) return <figure className="outdoor"><div className="outdoor-shell"><ImageBlock src={profile.outdoor} alt={images.outdoor} variant="outdoor" /></div><figcaption><span className="sys">PERSONAL ARCHIVE / 02</span><span>{images.caption}</span></figcaption></figure>;
  return <figure className="identity"><div className="portrait-shell"><span className="photo-index" aria-hidden="true">VNH / 01</span><ImageBlock src={profile.portrait} alt={images.portrait} variant="portrait" eager /><span className="frame-corner tl" aria-hidden="true" /><span className="frame-corner br" aria-hidden="true" /></div><figcaption><div><span className="sys">IDENTITY RECORD</span><strong>{profile.name}</strong></div><span className="record-mark" aria-hidden="true">H//</span><p>{additionalRole}</p></figcaption></figure>;
}
