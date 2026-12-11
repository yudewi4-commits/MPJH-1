import maxLogo from "@/assets/max-logo.svg";

export function MaxLogo({ className = "size-10" }: { className?: string }) {
  return <img src={maxLogo} alt="MAX" className={className} width={40} height={40} />;
}
