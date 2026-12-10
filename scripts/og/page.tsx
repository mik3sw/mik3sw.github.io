/*
  Route template for scripts/render-og.sh, which copies it to
  app/og-render/page.tsx, screenshots it and deletes it again.
*/
import { OgCard } from "@/scripts/og/og-card";

export default function Page() {
  return <OgCard />;
}
