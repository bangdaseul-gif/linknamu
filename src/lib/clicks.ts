import type { Collection } from "mongodb";
import { getDb } from "@/lib/mongodb";

type ClickCount = {
  _id: string;
  count: number;
  updatedAt: Date;
};

export function getClicks(): Collection<ClickCount> {
  return getDb().collection<ClickCount>("clicks");
}
