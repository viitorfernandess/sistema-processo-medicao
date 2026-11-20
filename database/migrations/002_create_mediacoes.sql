
CREATE TABLE mediacoes (
    id SERIAL PRIMARY KEY,
    processo_id INTEGER NOT NULL UNIQUE
        REFERENCES processos(id) ON DELETE CASCADE,
    data_inicio DATE NOT NULL,
    numero_caso VARCHAR(100) NOT NULL UNIQUE,
    partes_mediandos TEXT NOT NULL,
    resultado_mediacao VARCHAR(60) NOT NULL
        CHECK (
            resultado_mediacao IN (
                'Concluídos com acordo',
                'Concluídos sem transformação',
                'Concluídos com parcial transformação',
                'Desistência com transformação',
                'Desistência sem transformação',
                'Casos com êxito em mediação'
            )
        ),
    tipo_informacao_final VARCHAR(20)
        CHECK (
            tipo_informacao_final IN (
                'Informação A',
                'Informação B'
            )
        ),
    link_informacao_final TEXT,
    grupo TEXT
);
