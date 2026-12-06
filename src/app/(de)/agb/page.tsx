import { AgbView, agbMeta } from "@/views/LegalViews";

export const metadata = agbMeta("de");

export default function Page() {
  return <AgbView lang="de" />;
}
