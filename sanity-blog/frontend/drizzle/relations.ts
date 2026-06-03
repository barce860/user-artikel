import { relations } from "drizzle-orm/relations";
import { categorys, articles, users, comments, favorites } from "./schema";

export const articlesRelations = relations(articles, ({one, many}) => ({
	category: one(categorys, {
		fields: [articles.categoryId],
		references: [categorys.id]
	}),
	user: one(users, {
		fields: [articles.userId],
		references: [users.id]
	}),
	comments: many(comments),
	favorites: many(favorites),
}));

export const categorysRelations = relations(categorys, ({many}) => ({
	articles: many(articles),
}));

export const usersRelations = relations(users, ({many}) => ({
	articles: many(articles),
	comments: many(comments),
	favorites: many(favorites),
}));

export const commentsRelations = relations(comments, ({one}) => ({
	article: one(articles, {
		fields: [comments.articleId],
		references: [articles.id]
	}),
	user: one(users, {
		fields: [comments.userId],
		references: [users.id]
	}),
}));

export const favoritesRelations = relations(favorites, ({one}) => ({
	article: one(articles, {
		fields: [favorites.articleId],
		references: [articles.id]
	}),
	user: one(users, {
		fields: [favorites.userId],
		references: [users.id]
	}),
}));