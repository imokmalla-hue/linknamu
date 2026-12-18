import { after } from "next/server";
import { profile } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

function redirectTo(url: string) {
  return new Response(null, {
    status: 302,
    headers: { Location: url, "Cache-Control": "no-store" },
  });
}

async function findLink(ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  return profile.links.find((link) => link.id === id);
}

export async function GET(request: Request, ctx: RouteContext<"/go/[id]">) {
  const link = await findLink(ctx);
  if (!link) return new Response("Not Found", { status: 404 });

  // 브라우저의 미리 가져오기는 실제 클릭이 아니므로 세지 않습니다.
  const isPrefetch = request.headers.get("sec-purpose")?.includes("prefetch");
  if (!isPrefetch) after(() => recordClick(link.id));

  return redirectTo(link.url);
}

// HEAD 요청(링크 미리보기 봇 등)은 이동 주소만 알려주고 세지 않습니다.
export async function HEAD(_request: Request, ctx: RouteContext<"/go/[id]">) {
  const link = await findLink(ctx);
  return link ? redirectTo(link.url) : new Response(null, { status: 404 });
}
