import {
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { categories } from "./index";

export const unitTypeEnum = pgEnum("unit_type", [
  "kg",
  "g",
  "mg",
  "l",
  "ml",
  "un",
]);

export const products = pgTable("products", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  categoryId: uuid("category_id")
    .references(() => categories.id)
    .notNull(),
  unitPrice: integer("price").notNull(),
  unitType: unitTypeEnum("unit_type").notNull().default("un"),
  quantity: integer("quantity").notNull().default(0),
  minimumQuantity: integer("minimum_quantity").notNull().default(0),
  maximumQuantity: integer("maximum_quantity").notNull().default(0),
  deletedAt: timestamp("deleted_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
