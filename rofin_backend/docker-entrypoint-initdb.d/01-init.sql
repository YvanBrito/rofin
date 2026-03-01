-- ============================================
-- CRIAÇÃO DAS TABELAS
-- ============================================

-- Tabela: roles
CREATE TABLE IF NOT EXISTS roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(20) UNIQUE NOT NULL
);

-- Tabela: paymentmode
CREATE TABLE IF NOT EXISTS paymentmode (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(20) UNIQUE NOT NULL
);

-- Tabela: users
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Tabela: user_roles (relacionamento muitos-para-muitos)
CREATE TABLE IF NOT EXISTS user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles (id) ON DELETE CASCADE
);

-- Tabela: categories
CREATE TABLE IF NOT EXISTS categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    user_id BIGINT,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

-- Tabela: subcategories
CREATE TABLE IF NOT EXISTS subcategories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category_id BIGINT NOT NULL,
    FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE CASCADE,
    CONSTRAINT uk_subcategory_name_per_category UNIQUE (name, category_id)
);

-- Tabela: budgets
CREATE TABLE IF NOT EXISTS budgets (
    id BIGSERIAL PRIMARY KEY,
    value NUMERIC(19, 2) NOT NULL,
    type VARCHAR(50) NOT NULL,
    comment VARCHAR(255) NOT NULL,
    date TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    paymentmode_id BIGINT,
    user_id BIGINT,
    category_id BIGINT,
    subcategory_id BIGINT,
    FOREIGN KEY (paymentmode_id) REFERENCES paymentmode (id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL,
    FOREIGN KEY (subcategory_id) REFERENCES subcategories (id) ON DELETE SET NULL
);

-- ============================================
-- INSERÇÃO DE DADOS INICIAIS
-- ============================================

-- Insere roles
INSERT INTO
    roles (name)
VALUES ('ROLE_ADMIN'),
    ('ROLE_USER');

-- Insere modos de pagamento
INSERT INTO
    paymentmode (name)
VALUES ('Crédito'),
    ('Débito'),
    ('Dinheiro'),
    ('PIX');

-- Insere usuário de teste (senha: admin123)
-- A senha é criptografada com BCrypt
INSERT INTO
    users (
        username,
        email,
        password,
        created_at
    )
VALUES (
        'admin',
        'admin@teste.com',
        '$2a$10$oCNbQDm5IabuyZ249KV5xur/UBJDGqeOepy5B907N6NYEj/bzLiFy',
        NOW()
    );

-- Associa role ROLE_ADMIN ao usuário criado
INSERT INTO
    user_roles (user_id, role_id)
VALUES (
        1,
        (
            SELECT id
            FROM roles
            WHERE
                name = 'ROLE_ADMIN'
        )
    );