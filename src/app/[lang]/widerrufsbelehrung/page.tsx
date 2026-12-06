import { WiderrufsbelehrungView, widerrufsbelehrungMeta } from "@/views/LegalViews";
import { langFromParams, type LangParams } from "@/lib/lang-params";

export async function generateMetadata({ params }: LangParams) {
  return widerrufsbelehrungMeta(await langFromParams(params));
}

export default async function Page({ params }: LangParams) {
  return <WiderrufsbelehrungView lang={await langFromParams(params)} />;
}
