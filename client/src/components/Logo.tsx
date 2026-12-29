import { asset } from "../lib/asset";

export function Logo({ className, alt = "" }: { className: string; alt?: string }) {
  return <img src={asset("logo.svg")} alt={alt} width={40} height={40} className={className} />;
}
