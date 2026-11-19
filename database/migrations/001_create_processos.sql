
CREATE TABLE processos (
    id SERIAL PRIMARY KEY,
    registro_entrada DATE NOT NULL,
    numero_processo VARCHAR(100) NOT NULL UNIQUE,
    link_processo TEXT,
    partes TEXT NOT NULL,
    tipo_informacao VARCHAR(20) NOT NULL
        CHECK (tipo_informacao IN ('Informação A', 'Informação B')),
    link_informacao TEXT,
    observacoes VARCHAR(300),
    natureza_relacao VARCHAR(40) NOT NULL
        CHECK (
            natureza_relacao IN (
                'Vizinhança',
                'Familiar',
                'Idoso',
                'Outro',
                'Vizinhança e Familiar'
            )
        ),
    funcionario VARCHAR(20) NOT NULL
        CHECK (funcionario IN ('Sandra', 'Regina')),
    sis_digital VARCHAR(100),
    contatado VARCHAR(30) NOT NULL
        CHECK (contatado IN ('Mediação', 'Caso sem êxito')),
    motivo_sem_exito VARCHAR(50)
        CHECK (
            motivo_sem_exito IN (
                'Sem interesse',
                'Situação momentânea resolvida',
                'Não localizados'
            )
        ),
    CONSTRAINT check_motivo_sem_exito
        CHECK (
            (contatado = 'Mediação' AND motivo_sem_exito IS NULL)
            OR
            (contatado = 'Caso sem êxito' AND motivo_sem_exito IS NOT NULL)
        )
);
