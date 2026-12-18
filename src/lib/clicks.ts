import "server-only";
import { getDb } from "./mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

/** 링크의 클릭 수를 1 늘립니다. 실패해도 예외를 던지지 않습니다. */
export async function recordClick(linkId: string): Promise<void> {
  try {
    const db = getDb();
    if (!db) {
      console.warn("MONGODB_URI가 없어 클릭 수를 기록하지 않았습니다.");
      return;
    }
    await db
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: linkId },
        { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
        { upsert: true },
      );
  } catch (error) {
    console.error("클릭 수 기록 실패:", error);
  }
}
