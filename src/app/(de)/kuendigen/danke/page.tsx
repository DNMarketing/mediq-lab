import { KuendigenDankeView, kuendigenDankeMeta } from "@/views/KuendigenView";

export const metadata = kuendigenDankeMeta("de");

export default function Page() {
  return <KuendigenDankeView lang="de" />;
}
