import { boolean, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const quoteRequests = pgTable("quote_requests", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  services: jsonb("services").$type<string[]>().notNull(),
  serviceLocation: text("service_location").notNull(),
  vehicle: text("vehicle").notNull().default(""),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  smsOk: boolean("sms_ok").notNull().default(false),
  street: text("street").notNull(),
  city: text("city").notNull(),
  zip: text("zip").notNull(),
  referral: text("referral").notNull(),
  description: text("description").notNull().default(""),
  consent: boolean("consent").notNull().default(false),
});
