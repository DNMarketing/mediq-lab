import { WiderrufenDankeView, widerrufenDankeMeta } from "@/views/WiderrufenView";

export const metadata = widerrufenDankeMeta("de");

export default function Page() {
  return <WiderrufenDankeView lang="de" />;
}
