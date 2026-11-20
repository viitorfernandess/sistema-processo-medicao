CREATE TABLE historico_mediacoes (
    id SERIAL PRIMARY KEY,
    mediacao_id INTEGER NOT NULL
        REFERENCES mediacoes(id) ON DELETE CASCADE,
    data_atualizacao DATE NOT NULL,
    data_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    descricao TEXT NOT NULL
);