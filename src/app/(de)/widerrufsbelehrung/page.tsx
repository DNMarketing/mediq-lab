import { WiderrufsbelehrungView, widerrufsbelehrungMeta } from "@/views/LegalViews";

export const metadata = widerrufsbelehrungMeta("de");

export default function Page() {
  return <WiderrufsbelehrungView lang="de" />;
}
