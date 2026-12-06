import { WiderrufenView, widerrufenMeta } from "@/views/WiderrufenView";
import { langFromParams, type LangParams } from "@/lib/lang-params";

export async function generateMetadata({ params }: LangParams) {
  return widerrufenMeta(await langFromParams(params));
}

export default async function Page({ params }: LangParams) {
  return <WiderrufenView lang={await langFromParams(params)} />;
}
