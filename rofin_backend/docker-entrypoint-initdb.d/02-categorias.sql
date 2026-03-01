-- Script completo para popular as tabelas de categorias e subcategorias.
-- Este script assume que o user_id '1' já existe na tabela 'users'.

-- Insere as categorias de DESPESA
INSERT INTO categories ("name", "type", user_id) VALUES
('Alimentação', 'DESPESA', 1),
('Moradia', 'DESPESA', 1),
('Transporte', 'DESPESA', 1),
('Lazer', 'DESPESA', 1),
('Saúde', 'DESPESA', 1);

-- Insere as categorias de RECEITA
INSERT INTO categories ("name", "type", user_id) VALUES
('Salário', 'RECEITA', 1),
('Investimentos', 'RECEITA', 1),
('Outras Receitas', 'RECEITA', 1);

--
--- Insere as subcategorias
--

-- Subcategorias para 'Alimentação'
INSERT INTO subcategories ("name", category_id) VALUES
('Supermercado', (SELECT id FROM categories WHERE name = 'Alimentação' AND user_id = 1)),
('Restaurante', (SELECT id FROM categories WHERE name = 'Alimentação' AND user_id = 1)),
('Fast-Food', (SELECT id FROM categories WHERE name = 'Alimentação' AND user_id = 1));

-- Subcategorias para 'Moradia'
INSERT INTO subcategories ("name", category_id) VALUES
('Aluguel', (SELECT id FROM categories WHERE name = 'Moradia' AND user_id = 1)),
('Contas de Consumo', (SELECT id FROM categories WHERE name = 'Moradia' AND user_id = 1)),
('Manutenção', (SELECT id FROM categories WHERE name = 'Moradia' AND user_id = 1));

-- Subcategorias para 'Transporte'
INSERT INTO subcategories ("name", category_id) VALUES
('Combustível', (SELECT id FROM categories WHERE name = 'Transporte' AND user_id = 1)),
('Manutenção do Carro', (SELECT id FROM categories WHERE name = 'Transporte' AND user_id = 1)),
('Transporte Público', (SELECT id FROM categories WHERE name = 'Transporte' AND user_id = 1));

-- Subcategorias para 'Lazer'
INSERT INTO subcategories ("name", category_id) VALUES
('Viagens', (SELECT id FROM categories WHERE name = 'Lazer' AND user_id = 1)),
('Cinema/Teatro', (SELECT id FROM categories WHERE name = 'Lazer' AND user_id = 1)),
('Hobbies', (SELECT id FROM categories WHERE name = 'Lazer' AND user_id = 1));

-- Subcategorias para 'Saúde'
INSERT INTO subcategories ("name", category_id) VALUES
('Consultas', (SELECT id FROM categories WHERE name = 'Saúde' AND user_id = 1)),
('Medicamentos', (SELECT id FROM categories WHERE name = 'Saúde' AND user_id = 1)),
('Exames', (SELECT id FROM categories WHERE name = 'Saúde' AND user_id = 1));

-- Subcategorias para 'Salário'
INSERT INTO subcategories ("name", category_id) VALUES
('Salário Principal', (SELECT id FROM categories WHERE name = 'Salário' AND user_id = 1)),
('Renda Extra', (SELECT id FROM categories WHERE name = 'Salário' AND user_id = 1));

-- Subcategorias para 'Investimentos'
INSERT INTO subcategories ("name", category_id) VALUES
('Dividendos', (SELECT id FROM categories WHERE name = 'Investimentos' AND user_id = 1)),
('Renda Fixa', (SELECT id FROM categories WHERE name = 'Investimentos' AND user_id = 1)),
('Criptomoedas', (SELECT id FROM categories WHERE name = 'Investimentos' AND user_id = 1));

-- Subcategorias para 'Outras Receitas'
INSERT INTO subcategories ("name", category_id) VALUES
('Reembolso', (SELECT id FROM categories WHERE name = 'Outras Receitas' AND user_id = 1)),
('Presentes', (SELECT id FROM categories WHERE name = 'Outras Receitas' AND user_id = 1));