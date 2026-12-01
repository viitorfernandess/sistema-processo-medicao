
-- Tabela de processos
CREATE TABLE processos (
    id SERIAL PRIMARY KEY,
    registro_entrada DATE NOT NULL,
    numero_processo VARCHAR(100) NOT NULL UNIQUE,
    link_processo TEXT,
    partes TEXT NOT NULL,
    natureza_relacao VARCHAR(40) NOT NULL
        CHECK (natureza_relacao IN (
            'Vizinhança',
            'Familiar',
            'Idoso',
            'Outro',
            'Vizinhança e Familiar'
        )),
    funcionario VARCHAR(20) NOT NULL
        CHECK (funcionario IN ('Sandra', 'Regina')),
    sis_digital VARCHAR(100),
    contatado VARCHAR(30) NOT NULL DEFAULT 'Pendente'
        CHECK (contatado IN (
            'Pendente',
            'Mediação',
            'Caso sem êxito'
        )),
    motivo_sem_exito VARCHAR(50)
        CHECK (motivo_sem_exito IN (
            'Sem interesse',
            'Situação momentânea resolvida',
            'Não localizados'
        )),
    link_informacao_a TEXT,
    link_informacao_b TEXT,
    origem VARCHAR(150),

    CONSTRAINT check_motivo_sem_exito CHECK (
        (contatado IN ('Pendente', 'Mediação') AND motivo_sem_exito IS NULL)
        OR
        (contatado = 'Caso sem êxito' AND motivo_sem_exito IS NOT NULL)
    )
);

-- Tabela de mediações
CREATE TABLE mediacoes (
    id SERIAL PRIMARY KEY,
    processo_id INTEGER NOT NULL UNIQUE,
    data_inicio DATE NOT NULL,
    partes_mediandos TEXT NOT NULL,
    resultado_mediacao VARCHAR(60)
        CHECK (
            resultado_mediacao IS NULL
            OR resultado_mediacao IN (
                'Concluído com acordo',
                'Concluído sem acordo',
                'Concluído sem transformação',
                'Concluído com parcial transformação',
                'Desistência com transformação',
                'Desistência sem transformação',
                'Não adesão'
            )
        ),
    link_informacao_final TEXT,
    grupo TEXT,
    numero_caso VARCHAR(100),

    CONSTRAINT mediacoes_processo_id_fkey
        FOREIGN KEY (processo_id)
        REFERENCES processos(id)
        ON DELETE CASCADE
);

-- Tabela de histórico das mediações
CREATE TABLE historico_mediacoes (
    id SERIAL PRIMARY KEY,
    mediacao_id INTEGER NOT NULL,
    data_atualizacao DATE NOT NULL,
    data_registro TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    descricao TEXT NOT NULL,

    CONSTRAINT historico_mediacoes_mediacao_id_fkey
        FOREIGN KEY (mediacao_id)
        REFERENCES mediacoes(id)
        ON DELETE CASCADE
)

