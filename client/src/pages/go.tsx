import { useEffect } from "react";
import { useParams } from "wouter";
import { PAY_LINKS } from "@/lib/currency";

export default function Go() {
  const { key } = useParams<{ key: string }>();
  const links: Record<string, string> = { ...PAY_LINKS, earlyBirdDe: "https://checkout.revolut.com/pay/0fe9ae64-44a4-4966-8c78-032318a1234e", coolnerd: "https://checkout.revolut.com/pay/407c0807-edd2-451f-b3ea-da556ec2b671", dabba: "https://checkout.revolut.com/pay/16e68d34-6278-415f-a9f4-b44f51e74796", eddie: "https://checkout.revolut.com/pay/94737d00-0823-4c0c-998d-3d95e76519be", mia: "https://checkout.revolut.com/pay/d4fdd981-9b41-42f3-8498-2537b98821e4" };
  const target = links[key ?? ""];
  useEffect(() => {
    const t = setTimeout(() => window.location.replace(target ?? "/"), 900);
    return () => clearTimeout(t);
  }, [target]);
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0c0c0e", color: "#e9b63c", fontFamily: "system-ui, sans-serif" }}>
      <p>Taking you to secure checkout…</p>
    </div>
  );
}
