	import { mysqlTable,primaryKey, int, varchar, longtext, datetime, unique, mysqlEnum } from "drizzle-orm/mysql-core"
	import { sql } from "drizzle-orm";

	export const articles = mysqlTable("articles", {
		id: int().autoincrement().notNull(),
		title: varchar({ length: 100 }).notNull(),
		content: longtext().notNull(),
		userId: int("user_id").references(() => users.id),
		categoryId: int("category_id").references(() => categorys.id),
		createdAt: datetime("created_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
		updateAt: datetime("update_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
	},
	(table) => [
		primaryKey({ columns: [table.id], name: "articles_id"}),
	]);

	export const categorys = mysqlTable("categorys", {
		id: int().autoincrement().notNull(),
		name: varchar({ length: 255 }).notNull(),
		desc: varchar({ length: 255 }).notNull(),
		createdAt: datetime("created_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
		updateAt: datetime("update_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
	},
	(table) => [
		primaryKey({ columns: [table.id], name: "categorys_id"}),
	]);

	export const comments = mysqlTable("comments", {
		id: int().autoincrement().notNull(),
		comment: varchar({ length: 255 }).notNull(),
		userId: int("user_id").references(() => users.id),
		articleId: int("article_id").references(() => articles.id),
		createdAt: datetime("created_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
		updateAt: datetime("update_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
	},
	(table) => [
		primaryKey({ columns: [table.id], name: "comments_id"}),
	]);

	export const favorites = mysqlTable("favorites", {
		id: int().autoincrement().notNull(),
		userId: int("user_id").references(() => users.id),
		articleId: int("article_id").references(() => articles.id),
		createdAt: datetime("created_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
		updateAt: datetime("update_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
	},
	(table) => [
		primaryKey({ columns: [table.id], name: "favorites_id"}),
	]);

	export const users = mysqlTable("users", {
		id: int().autoincrement().notNull(),
		name: varchar({ length: 255 }).notNull(),
		email: varchar({ length: 100 }).notNull(),
		password: varchar({ length: 255 }).notNull(),
		jkl: mysqlEnum(['Pria','Wanita']).notNull(),
		alamat: varchar({ length: 255 }).notNull(),
		role: mysqlEnum(['Admin','User']).notNull(),
		createdAt: datetime("created_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
		updateAt: datetime("update_at", { mode: 'string'}).default(sql`(CURRENT_TIMESTAMP)`).notNull(),
	},
	(table) => [
		primaryKey({ columns: [table.id], name: "users_id"}),
		unique("users_email_unique").on(table.email),
	]);
