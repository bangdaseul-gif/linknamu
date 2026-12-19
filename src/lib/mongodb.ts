import { MongoClient, type Db } from "mongodb";

// 개발 중 코드가 다시 로드되어도 연결을 새로 만들지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

export function getDb(): Db {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 없습니다.");

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });

  // 데이터베이스 이름은 연결 주소에 적힌 값(linknamu)을 사용합니다.
  return globalForMongo.mongoClient.db();
}
