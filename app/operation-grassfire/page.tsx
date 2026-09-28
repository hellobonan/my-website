import { headers } from "next/headers";
import FilmPageClient from "./film-page-client";

export default async function OperationGrassfire() {
  const requestHeaders = await headers();
  const country = requestHeaders.get("x-vercel-ip-country")?.toUpperCase();

  return <FilmPageClient useChinaSource={country === "CN"} />;
}
