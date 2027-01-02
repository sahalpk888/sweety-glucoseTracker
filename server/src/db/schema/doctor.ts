import { pgEnum, pgTable, uuid, varchar } from "drizzle-orm/pg-core";



export const doctorSchema=pgTable("doctor",{
    id:uuid("id").defaultRandom().primaryKey(),
    name:varchar("name").notNull(),
    email:varchar("email").notNull(),
    passwordHash:varchar("password_hash",{length:255}).notNull(),
})