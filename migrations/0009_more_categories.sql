-- Migration 0009: Add additional FMCG categories
INSERT OR IGNORE INTO categories (name) VALUES
  ('Toothpaste'),
  ('Dish Bar'),
  ('Dish Liquid'),
  ('Toothbrush');
