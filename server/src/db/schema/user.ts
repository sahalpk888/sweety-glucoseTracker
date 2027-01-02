import { pgEnum, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { doctorSchema } from "./doctor.js";



export const userSchema=pgTable("user",{
    id:uuid("id").defaultRandom().primaryKey(),
    name:varchar("name").notNull(),
    email:varchar("email").notNull(),
    doctorId:uuid("doctor_id").notNull().references(()=>doctorSchema.id,{onDelete:"cascade"}),
    passwordHash:varchar("password_hash",{length:255}).notNull(),
})