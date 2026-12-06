import { KuendigenView, kuendigenMeta } from "@/views/KuendigenView";

export const metadata = kuendigenMeta("de");

export default function Page() {
  return <KuendigenView lang="de" />;
}
