-- Consultas reproduziveis da serie de incidentes Pix.
-- Rode sobre o CSV exportado do painel (incidentes-pix-dados.csv)
-- em DuckDB ou SQLite. Grandezas nunca se somam entre si.

-- 1. Registros do recorte por ano e grandeza
SELECT ano, metrica, COUNT(*) AS registros
FROM incidentes
GROUP BY ano, metrica
ORDER BY ano, metrica;

-- 2. Ranking por chaves expostas
SELECT codigo, orgao, valor, aproximado, periodo, fonte
FROM incidentes
WHERE metrica = 'chaves'
ORDER BY valor DESC;

-- 3. Demora do corte ao aviso, so datas publicadas
SELECT codigo, orgao, dias_ate_aviso
FROM incidentes
WHERE dias_ate_aviso IS NOT NULL
ORDER BY dias_ate_aviso DESC;

-- 4. Qualidade: registros sem campo publicado
SELECT COUNT(*) AS sem_campos_publicados
FROM incidentes
WHERE campos = 'não publicado';
