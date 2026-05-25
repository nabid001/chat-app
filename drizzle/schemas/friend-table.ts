import { pgEnum, pgTable, text, unique } from "drizzle-orm/pg-core";

import { id, createdAt, updatedAt } from "./schemaHelper";

const friendStatus = ["pending", "accepted", "blocked"] as const;

export const friendStatusEnum = pgEnum("friend_status", friendStatus);

export const friendTable = pgTable(
  "friends",
  {
    id,
    userOneId: text("user_one_id").notNull(),
    userTwoId: text("user_two_id").notNull(),
    status: friendStatusEnum().notNull().default("pending"),
    requestedById: text("requested_by_id").notNull(),
    createdAt,
    updatedAt,
  },

  (table) => ({
    uniqueFriendship: unique().on(table.userOneId, table.userTwoId),
  })
);
