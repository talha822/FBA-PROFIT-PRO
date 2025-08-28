import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const calculations = pgTable("calculations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  productName: text("product_name"),
  sellingPrice: real("selling_price").notNull(),
  cogs: real("cogs").notNull(),
  category: text("category").notNull(),
  marketplace: text("marketplace").notNull().default("US"),
  length: real("length").notNull(),
  width: real("width").notNull(),
  height: real("height").notNull(),
  weight: real("weight").notNull(),
  shippingCost: real("shipping_cost").default(0),
  adCost: real("ad_cost").default(0),
  prepCost: real("prep_cost").default(0),
  customsCost: real("customs_cost").default(0),
  otherCost: real("other_cost").default(0),
  netProfit: real("net_profit"),
  profitMargin: real("profit_margin"),
  roi: real("roi"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertCalculationSchema = createInsertSchema(calculations).omit({
  id: true,
  userId: true,
  netProfit: true,
  profitMargin: true,
  roi: true,
  createdAt: true,
});

export const calculationInputSchema = z.object({
  sellingPrice: z.number().min(0.01),
  cogs: z.number().min(0),
  category: z.string().min(1),
  marketplace: z.string().default("US"),
  length: z.number().min(0.1),
  width: z.number().min(0.1),
  height: z.number().min(0.1),
  weight: z.number().min(0.1),
  shippingCost: z.number().min(0).default(0),
  adCost: z.number().min(0).default(0),
  prepCost: z.number().min(0).default(0),
  customsCost: z.number().min(0).default(0),
  otherCost: z.number().min(0).default(0),
});

export const priceOptimizationSchema = z.object({
  currentPrice: z.number().min(0.01),
  targetROI: z.number().min(0).default(30),
  competitorPrices: z.array(z.number()).optional(),
  productDetails: z.string().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertCalculation = z.infer<typeof insertCalculationSchema>;
export type Calculation = typeof calculations.$inferSelect;
export type CalculationInput = z.infer<typeof calculationInputSchema>;
export type PriceOptimizationInput = z.infer<typeof priceOptimizationSchema>;
