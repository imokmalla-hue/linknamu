import "server-only";
import { MongoClient, type Db } from "mongodb";

// 개발 모드의 핫 리로드에서도 연결을 재사용하도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

/** MONGODB_URI가 설정되지 않았으면 null을 반환합니다. */
export function getDb(): Db | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return globalForMongo.mongoClient.db(process.env.MONGODB_DB || "linknamu");
}
