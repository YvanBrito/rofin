-- Script para popular a tabela 'budgets' com orçamentos de exemplo.
-- Assegure que as tabelas 'categories', 'subcategories' e 'paymentmode' já foram preenchidas.

INSERT INTO budgets ("comment", "date", "type", category_id, created_at, paymentmode_id, subcategory_id, updated_at, user_id, value) VALUES

-- Despesa: Compra no supermercado
('Compra mensal de supermercado', '2025-08-28 10:15:00.000',
 (SELECT "type" FROM categories WHERE name = 'Alimentação' AND user_id = 1),
 (SELECT id FROM categories WHERE name = 'Alimentação' AND user_id = 1),
 '2025-08-28 10:15:00.000',
 1, -- Crédito
 (SELECT id FROM subcategories WHERE name = 'Supermercado' AND category_id = (SELECT id FROM categories WHERE name = 'Alimentação')),
 '2025-08-28 10:15:00.000',
 1,
 350.50),

-- Despesa: Pagamento de contas de moradia
('Pagamento da conta de luz', '2025-08-20 16:30:00.000',
 (SELECT "type" FROM categories WHERE name = 'Moradia' AND user_id = 1),
 (SELECT id FROM categories WHERE name = 'Moradia' AND user_id = 1),
 '2025-08-20 16:30:00.000',
 3, -- Dinheiro
 (SELECT id FROM subcategories WHERE name = 'Contas de Consumo' AND category_id = (SELECT id FROM categories WHERE name = 'Moradia')),
 '2025-08-20 16:30:00.000',
 1,
 180.75),

-- Receita: Salário
('Recebimento de salário do mês', '2025-09-01 09:00:00.000',
 (SELECT "type" FROM categories WHERE name = 'Salário' AND user_id = 1),
 (SELECT id FROM categories WHERE name = 'Salário' AND user_id = 1),
 '2025-09-01 09:00:00.000',
 4, -- PIX
 (SELECT id FROM subcategories WHERE name = 'Salário Principal' AND category_id = (SELECT id FROM categories WHERE name = 'Salário')),
 '2025-09-01 09:00:00.000',
 1,
 2500.00),

-- Despesa: Abastecimento de combustível
('Abastecimento de gasolina', '2025-08-25 08:45:00.000',
 (SELECT "type" FROM categories WHERE name = 'Transporte' AND user_id = 1),
 (SELECT id FROM categories WHERE name = 'Transporte' AND user_id = 1),
 '2025-08-25 08:45:00.000',
 2, -- Débito
 (SELECT id FROM subcategories WHERE name = 'Combustível' AND category_id = (SELECT id FROM categories WHERE name = 'Transporte')),
 '2025-08-25 08:45:00.000',
 1,
 85.00),

-- Despesa: Jantar em restaurante
('Jantar de aniversário', '2025-08-15 20:30:00.000',
 (SELECT "type" FROM categories WHERE name = 'Alimentação' AND user_id = 1),
 (SELECT id FROM categories WHERE name = 'Alimentação' AND user_id = 1),
 '2025-08-15 20:30:00.000',
 1, -- Crédito
 (SELECT id FROM subcategories WHERE name = 'Restaurante' AND category_id = (SELECT id FROM categories WHERE name = 'Alimentação')),
 '2025-08-15 20:30:00.000',
 1,
 120.90),

-- Receita: Reembolso de despesa
('Reembolso de despesa de viagem', '2025-09-01 14:00:00.000',
 (SELECT "type" FROM categories WHERE name = 'Outras Receitas' AND user_id = 1),
 (SELECT id FROM categories WHERE name = 'Outras Receitas' AND user_id = 1),
 '2025-09-01 14:00:00.000',
 4, -- PIX
 (SELECT id FROM subcategories WHERE name = 'Reembolso' AND category_id = (SELECT id FROM categories WHERE name = 'Outras Receitas')),
 '2025-09-01 14:00:00.000',
 1,
 50.00),

 -- 1. Despesa: Consulta médica
 ('Consulta com o dentista', '2025-08-10 11:00:00.000',
  (SELECT "type" FROM categories WHERE name = 'Saúde' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Saúde' AND user_id = 1),
  '2025-08-10 11:00:00.000',
  2, -- Débito
  (SELECT id FROM subcategories WHERE name = 'Consultas' AND category_id = (SELECT id FROM categories WHERE name = 'Saúde')),
  '2025-08-10 11:00:00.000',
  1,
  250.00),

 -- 2. Despesa: Ingresso para show
 ('Ingresso para show de música', '2025-08-05 19:30:00.000',
  (SELECT "type" FROM categories WHERE name = 'Lazer' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Lazer' AND user_id = 1),
  '2025-08-05 19:30:00.000',
  1, -- Crédito
  (SELECT id FROM subcategories WHERE name = 'Hobbies' AND category_id = (SELECT id FROM categories WHERE name = 'Lazer')),
  '2025-08-05 19:30:00.000',
  1,
  90.00),

 -- 3. Receita: Venda de item usado
 ('Venda de jogo de videogame usado', '2025-08-18 17:10:00.000',
  (SELECT "type" FROM categories WHERE name = 'Outras Receitas' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Outras Receitas' AND user_id = 1),
  '2025-08-18 17:10:00.000',
  4, -- PIX
  (SELECT id FROM subcategories WHERE name = 'Presentes' AND category_id = (SELECT id FROM categories WHERE name = 'Outras Receitas')),
  '2025-08-18 17:10:00.000',
  1,
  150.00),

 -- 4. Despesa: Manutenção do carro
 ('Troca de óleo do carro', '2025-07-30 14:00:00.000',
  (SELECT "type" FROM categories WHERE name = 'Transporte' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Transporte' AND user_id = 1),
  '2025-07-30 14:00:00.000',
  1, -- Crédito
  (SELECT id FROM subcategories WHERE name = 'Manutenção do Carro' AND category_id = (SELECT id FROM categories WHERE name = 'Transporte')),
  '2025-07-30 14:00:00.000',
  1,
  195.00),

 -- 5. Receita: Renda extra de freelancing
 ('Pagamento por projeto freelancer', '2025-08-22 10:40:00.000',
  (SELECT "type" FROM categories WHERE name = 'Salário' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Salário' AND user_id = 1),
  '2025-08-22 10:40:00.000',
  4, -- PIX
  (SELECT id FROM subcategories WHERE name = 'Renda Extra' AND category_id = (SELECT id FROM categories WHERE name = 'Salário')),
  '2025-08-22 10:40:00.000',
  1,
  600.00),

 -- 6. Despesa: Almoço de trabalho
 ('Almoço em restaurante próximo ao trabalho', '2025-09-01 12:35:00.000',
  (SELECT "type" FROM categories WHERE name = 'Alimentação' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Alimentação' AND user_id = 1),
  '2025-09-01 12:35:00.000',
  2, -- Débito
  (SELECT id FROM subcategories WHERE name = 'Restaurante' AND category_id = (SELECT id FROM categories WHERE name = 'Alimentação')),
  '2025-09-01 12:35:00.000',
  1,
  45.00),

 -- 7. Despesa: Mensalidade de internet
 ('Pagamento de conta de internet', '2025-08-01 18:00:00.000',
  (SELECT "type" FROM categories WHERE name = 'Moradia' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Moradia' AND user_id = 1),
  '2025-08-01 18:00:00.000',
  4, -- PIX
  (SELECT id FROM subcategories WHERE name = 'Contas de Consumo' AND category_id = (SELECT id FROM categories WHERE name = 'Moradia')),
  '2025-08-01 18:00:00.000',
  1,
  110.00),

 -- 8. Receita: Rendimento de dividendos
 ('Rendimento de dividendos de ações', '2025-08-29 15:20:00.000',
  (SELECT "type" FROM categories WHERE name = 'Investimentos' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Investimentos' AND user_id = 1),
  '2025-08-29 15:20:00.000',
  4, -- PIX
  (SELECT id FROM subcategories WHERE name = 'Dividendos' AND category_id = (SELECT id FROM categories WHERE name = 'Investimentos')),
  '2025-08-29 15:20:00.000',
  1,
  85.50),

 -- 9. Despesa: Remédios
 ('Compra de medicamentos na farmácia', '2025-08-12 13:10:00.000',
  (SELECT "type" FROM categories WHERE name = 'Saúde' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Saúde' AND user_id = 1),
  '2025-08-12 13:10:00.000',
  3, -- Dinheiro
  (SELECT id FROM subcategories WHERE name = 'Medicamentos' AND category_id = (SELECT id FROM categories WHERE name = 'Saúde')),
  '2025-08-12 13:10:00.000',
  1,
  65.00),

 -- 10. Despesa: Viagem de fim de semana
 ('Gastos com hospedagem em viagem', '2025-08-20 12:00:00.000',
  (SELECT "type" FROM categories WHERE name = 'Lazer' AND user_id = 1),
  (SELECT id FROM categories WHERE name = 'Lazer' AND user_id = 1),
  '2025-08-20 12:00:00.000',
  1, -- Crédito
  (SELECT id FROM subcategories WHERE name = 'Viagens' AND category_id = (SELECT id FROM categories WHERE name = 'Lazer')),
  '2025-08-20 12:00:00.000',
  1,
  450.00);