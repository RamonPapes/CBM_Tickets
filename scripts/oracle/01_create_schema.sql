-- =============================================================
-- CBM Tickets - Script de inicialização do schema Oracle
-- Executado uma única vez pelo container na primeira subida
-- Este script roda como SYSDBA no CDB (XE)
-- =============================================================

-- Muda sessão para o PDB plugável (XEPDB1)
ALTER SESSION SET CONTAINER = XEPDB1;

-- Remove o usuário se já existir (útil em re-criações)
DECLARE
  v_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO v_count
  FROM dba_users
  WHERE username = 'CBM_TICKETS';

  IF v_count > 0 THEN
    EXECUTE IMMEDIATE 'DROP USER CBM_TICKETS CASCADE';
    DBMS_OUTPUT.PUT_LINE('Usuário CBM_TICKETS removido.');
  END IF;
END;
/

-- Cria o usuário/schema da aplicação
CREATE USER CBM_TICKETS IDENTIFIED BY "CbmTickets#App2024"
  DEFAULT TABLESPACE USERS
  TEMPORARY TABLESPACE TEMP
  QUOTA UNLIMITED ON USERS;

-- Permissões necessárias para o TypeORM gerenciar o schema
GRANT CONNECT           TO CBM_TICKETS;
GRANT RESOURCE          TO CBM_TICKETS;
GRANT UNLIMITED TABLESPACE TO CBM_TICKETS;
GRANT CREATE SESSION    TO CBM_TICKETS;
GRANT CREATE TABLE      TO CBM_TICKETS;
GRANT CREATE SEQUENCE   TO CBM_TICKETS;
GRANT CREATE TRIGGER    TO CBM_TICKETS;
GRANT CREATE VIEW       TO CBM_TICKETS;
GRANT CREATE PROCEDURE  TO CBM_TICKETS;
GRANT CREATE TYPE       TO CBM_TICKETS;

COMMIT;

PROMPT >>> Schema CBM_TICKETS criado com sucesso no PDB XEPDB1!
