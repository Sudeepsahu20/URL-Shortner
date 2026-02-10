import {pgTable,uuid,varchar,text,timestamp} from 'drizzle-orm/pg-core' 
import {UsersTable} from './user.model.js'


export const urlsTable=pgTable('urls',{
id: uuid('id').primaryKey().defaultRandom(),

shortCode:varchar('code',{length:155}).notNull().unique(),
target_URL:text('target_url').notNull(),
 
userId:uuid('user_id').references(()=>UsersTable.id).notNull(),

createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').notNull().$onUpdate(() => new Date()),
})