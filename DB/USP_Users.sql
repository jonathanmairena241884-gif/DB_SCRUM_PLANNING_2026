
USE [DB_SCRUM_PLANNING];
GO

CREATE OR ALTER PROCEDURE [SQM_SECURITY].[USP_Users]
(
    @i_userId INT = NULL,
    @i_userFullName VARCHAR(80) = NULL,
    @i_userName VARCHAR(80) = NULL,
    @i_userEmail VARCHAR(80) = NULL,
    @i_userPassword VARCHAR(256) = NULL,
    @i_userRolId INT = NULL,
    @i_userCreationDate DATETIME = NULL,
    @i_userCreatorId INT = NULL,
    @i_userModificationDate DATETIME = NULL,
    @i_userModificatorId INT = NULL,
    @i_userEnable BIT = NULL,
    @i_PageNumber INT = 1,
    @i_RowsPerPage INT = 10,
    @w_Accion CHAR(1),
    @o_Numero INT = NULL OUTPUT,
    @o_MensajeTecnico VARCHAR(500) = NULL OUTPUT,
    @o_MensajeUsuario VARCHAR(500) = NULL OUTPUT
)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @w_userPasswordEncrypted VARBINARY(256);
    DECLARE @w_totalRows INT = 0;
    DECLARE @w_Offset BIGINT;

    SET @o_Numero = NULL;
    SET @o_MensajeTecnico = NULL;
    SET @o_MensajeUsuario = NULL;

    /* INSERTAR USUARIO */
    IF @w_Accion = 'I'
    BEGIN
        IF ISNULL(LTRIM(RTRIM(@i_userFullName)), '') = ''
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL NOMBRE COMPLETO ES OBLIGATORIO';
        END
        ELSE IF ISNULL(LTRIM(RTRIM(@i_userName)), '') = ''
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL NOMBRE DE USUARIO ES OBLIGATORIO';
        END
        ELSE IF ISNULL(LTRIM(RTRIM(@i_userEmail)), '') = ''
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL CORREO ELECTRONICO ES OBLIGATORIO';
        END
        ELSE IF ISNULL(@i_userPassword, '') = ''
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'LA CONTRASEÑA ES OBLIGATORIA';
        END
        ELSE IF @i_userRolId IS NULL
            OR NOT EXISTS
            (
                SELECT 1
                FROM [SQM_SECURITY].[TBL_Roles]
                WHERE rolId = @i_userRolId
                  AND rolEnable = 1
            )
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL ROL NO EXISTE O NO ESTA HABILITADO';
        END
        ELSE IF EXISTS
        (
            SELECT 1
            FROM [SQM_SECURITY].[TBL_Users]
            WHERE userName = @i_userName
        )
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL NOMBRE DE USUARIO YA EXISTE';
        END
        ELSE IF EXISTS
        (
            SELECT 1
            FROM [SQM_SECURITY].[TBL_Users]
            WHERE userEmail = @i_userEmail
        )
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL CORREO ELECTRONICO YA EXISTE';
        END
        ELSE
        BEGIN
            BEGIN TRY
                BEGIN TRANSACTION;

                OPEN SYMMETRIC KEY KEY_HASH
                    DECRYPTION BY CERTIFICATE CERT_SCRUMPLANNING;

                SET @w_userPasswordEncrypted =
                    [SQM_SECURITY].[Fn_EncryptByKey](@i_userPassword);

                CLOSE SYMMETRIC KEY KEY_HASH;

                IF @w_userPasswordEncrypted IS NULL
                    THROW 50001, 'NO FUE POSIBLE CIFRAR LA CONTRASEÑA', 1;

                INSERT INTO [SQM_SECURITY].[TBL_Users]
                (
                    userFullName,
                    userName,
                    userEmail,
                    userPassword,
                    userRolId,
                    userCreationDate,
                    userCreatorId,
                    userModificationDate,
                    userModificatorId,
                    userEnable
                )
                VALUES
                (
                    @i_userFullName,
                    @i_userName,
                    @i_userEmail,
                    @w_userPasswordEncrypted,
                    @i_userRolId,
                    COALESCE(@i_userCreationDate, GETDATE()),
                    @i_userCreatorId,
                    GETDATE(),
                    NULL,
                    1
                );

                COMMIT TRANSACTION;

                SET @o_Numero = 201;
                SET @o_MensajeUsuario = 'USUARIO REGISTRADO CORRECTAMENTE';
            END TRY
            BEGIN CATCH
                IF EXISTS
                (
                    SELECT 1 FROM sys.openkeys
                    WHERE key_name = 'KEY_HASH'
                )
                    CLOSE SYMMETRIC KEY KEY_HASH;

                IF XACT_STATE() <> 0
                    ROLLBACK TRANSACTION;

                SET @o_Numero = 500;
                SET @o_MensajeUsuario = 'ERROR AL REGISTRAR USUARIO';
                SET @o_MensajeTecnico =
                    CONCAT_WS(' - ', ERROR_PROCEDURE(),
                    ERROR_LINE(), ERROR_MESSAGE());
            END CATCH;
        END;

        SELECT
            @o_Numero AS status_code,
            @o_MensajeUsuario AS message_user,
            @o_MensajeTecnico AS message_tech;

        RETURN;
    END;

    /* ACTUALIZAR USUARIO */
    ELSE IF @w_Accion = 'U'
    BEGIN
        IF ISNULL(@i_userId, 0) <= 0
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL ID DEL USUARIO ES OBLIGATORIO';
        END
        ELSE IF ISNULL(@i_userModificatorId, 0) <= 0
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL ID DEL MODIFICADOR ES OBLIGATORIO';
        END
        ELSE IF NOT EXISTS
        (
            SELECT 1
            FROM [SQM_SECURITY].[TBL_Users]
            WHERE userId = @i_userId
        )
        BEGIN
            SET @o_Numero = 404;
            SET @o_MensajeUsuario = 'EL USUARIO NO EXISTE';
        END
        ELSE IF @i_userName IS NOT NULL
            AND EXISTS
            (
                SELECT 1
                FROM [SQM_SECURITY].[TBL_Users]
                WHERE userName = @i_userName
                  AND userId <> @i_userId
            )
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL NOMBRE DE USUARIO YA EXISTE';
        END
        ELSE IF @i_userEmail IS NOT NULL
            AND EXISTS
            (
                SELECT 1
                FROM [SQM_SECURITY].[TBL_Users]
                WHERE userEmail = @i_userEmail
                  AND userId <> @i_userId
            )
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL CORREO ELECTRONICO YA EXISTE';
        END
        ELSE IF @i_userRolId IS NOT NULL
            AND NOT EXISTS
            (
                SELECT 1
                FROM [SQM_SECURITY].[TBL_Roles]
                WHERE rolId = @i_userRolId
                  AND rolEnable = 1
            )
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'EL ROL NO EXISTE O NO ESTA HABILITADO';
        END
        ELSE IF @i_userPassword IS NOT NULL
            AND @i_userPassword = ''
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario = 'LA CONTRASEÑA NO PUEDE ESTAR VACIA';
        END
        ELSE
        BEGIN
            BEGIN TRY
                BEGIN TRANSACTION;

                IF @i_userPassword IS NOT NULL
                BEGIN
                    OPEN SYMMETRIC KEY KEY_HASH
                        DECRYPTION BY CERTIFICATE CERT_SCRUMPLANNING;

                    SET @w_userPasswordEncrypted =
                        [SQM_SECURITY].[Fn_EncryptByKey](@i_userPassword);

                    CLOSE SYMMETRIC KEY KEY_HASH;

                    IF @w_userPasswordEncrypted IS NULL
                        THROW 50002, 'NO FUE POSIBLE CIFRAR LA CONTRASEÑA', 1;
                END;

                UPDATE [SQM_SECURITY].[TBL_Users]
                SET userFullName = COALESCE(@i_userFullName, userFullName),
                    userName = COALESCE(@i_userName, userName),
                    userEmail = COALESCE(@i_userEmail, userEmail),
                    userPassword = COALESCE(
                        @w_userPasswordEncrypted, userPassword
                    ),
                    userRolId = COALESCE(@i_userRolId, userRolId),
                    userModificationDate = GETDATE(),
                    userModificatorId = @i_userModificatorId,
                    userEnable = COALESCE(@i_userEnable, userEnable)
                WHERE userId = @i_userId;

                COMMIT TRANSACTION;

                SET @o_Numero = 200;
                SET @o_MensajeUsuario = 'USUARIO ACTUALIZADO CORRECTAMENTE';
            END TRY
            BEGIN CATCH
                IF EXISTS
                (
                    SELECT 1 FROM sys.openkeys
                    WHERE key_name = 'KEY_HASH'
                )
                    CLOSE SYMMETRIC KEY KEY_HASH;

                IF XACT_STATE() <> 0
                    ROLLBACK TRANSACTION;

                SET @o_Numero = 500;
                SET @o_MensajeUsuario = 'ERROR AL ACTUALIZAR USUARIO';
                SET @o_MensajeTecnico =
                    CONCAT_WS(' - ', ERROR_PROCEDURE(),
                    ERROR_LINE(), ERROR_MESSAGE());
            END CATCH;
        END;

        SELECT
            @o_Numero AS status_code,
            @o_MensajeUsuario AS message_user,
            @o_MensajeTecnico AS message_tech;

        RETURN;
    END;

    /* LISTAR USUARIOS CON PAGINACION */
    ELSE IF @w_Accion = 'S'
    BEGIN
        IF ISNULL(@i_PageNumber, 0) <= 0
            OR ISNULL(@i_RowsPerPage, 0) <= 0
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario =
                'LA PAGINA Y EL TAMANO DE PAGINA DEBEN SER MAYORES QUE CERO';

            SELECT TOP 0
                userId, userFullName, userName, userEmail, userRolId,
                userCreationDate, userCreatorId, userModificationDate,
                userModificatorId, userEnable
            FROM [SQM_SECURITY].[TBL_Users];
        END
        ELSE
        BEGIN
            SET @w_Offset =
                (CONVERT(BIGINT, @i_PageNumber) - 1)
                * CONVERT(BIGINT, @i_RowsPerPage);

            BEGIN TRY
                SELECT
                    userId,
                    userFullName,
                    userName,
                    userEmail,
                    userRolId,
                    userCreationDate,
                    userCreatorId,
                    userModificationDate,
                    userModificatorId,
                    userEnable
                FROM [SQM_SECURITY].[TBL_Users]
                ORDER BY userId
                OFFSET @w_Offset ROWS
                FETCH NEXT @i_RowsPerPage ROWS ONLY;

                SET @w_totalRows = @@ROWCOUNT;

                IF @w_totalRows > 0
                BEGIN
                    SET @o_Numero = 200;
                    SET @o_MensajeUsuario = 'USUARIOS LISTADOS CORRECTAMENTE';
                END
                ELSE
                BEGIN
                    SET @o_Numero = 204;
                    SET @o_MensajeUsuario = 'NO HAY MAS REGISTROS PARA LISTAR';
                END;
            END TRY
            BEGIN CATCH
                SET @o_Numero = 500;
                SET @o_MensajeUsuario = 'ERROR AL LISTAR LOS USUARIOS';
                SET @o_MensajeTecnico =
                    CONCAT_WS(' - ', ERROR_PROCEDURE(),
                    ERROR_LINE(), ERROR_MESSAGE());

                SELECT TOP 0
                    userId, userFullName, userName, userEmail, userRolId,
                    userCreationDate, userCreatorId, userModificationDate,
                    userModificatorId, userEnable
                FROM [SQM_SECURITY].[TBL_Users];
            END CATCH;
        END;

        SELECT
            @o_Numero AS status_code,
            @o_MensajeUsuario AS message_user,
            @o_MensajeTecnico AS message_tech;

        RETURN;
    END;

    /* AUTENTICAR USUARIO */
    ELSE IF @w_Accion = 'L'
    BEGIN
        IF ISNULL(LTRIM(RTRIM(@i_userName)), '') = ''
            OR ISNULL(@i_userPassword, '') = ''
        BEGIN
            SET @o_Numero = 400;
            SET @o_MensajeUsuario =
                'EL USUARIO Y LA CONTRASEÑA SON OBLIGATORIOS';

            SELECT
                CAST(NULL AS INT) AS userId,
                CAST(NULL AS VARCHAR(80)) AS userName,
                CAST(NULL AS INT) AS userRolId
            WHERE 1 = 0;
        END
        ELSE
        BEGIN
            BEGIN TRY
                OPEN SYMMETRIC KEY KEY_HASH
                    DECRYPTION BY CERTIFICATE CERT_SCRUMPLANNING;

                SELECT
                    userId,
                    userName,
                    userRolId
                FROM [SQM_SECURITY].[TBL_Users]
                WHERE userName = @i_userName
                  AND userEnable = 1
                  AND [SQM_SECURITY].[Fn_DecryptByKey](userPassword)
                      = @i_userPassword;

                SET @w_totalRows = @@ROWCOUNT;

                CLOSE SYMMETRIC KEY KEY_HASH;

                IF @w_totalRows > 0
                BEGIN
                    SET @o_Numero = 200;
                    SET @o_MensajeUsuario = 'AUTENTICACION CORRECTA';
                END
                ELSE
                BEGIN
                    SET @o_Numero = 401;
                    SET @o_MensajeUsuario =
                        'USUARIO O CONTRASEÑA INCORRECTOS';
                END;
            END TRY
            BEGIN CATCH
                IF EXISTS
                (
                    SELECT 1 FROM sys.openkeys
                    WHERE key_name = 'KEY_HASH'
                )
                    CLOSE SYMMETRIC KEY KEY_HASH;

                SET @o_Numero = 500;
                SET @o_MensajeUsuario =
                    'NO FUE POSIBLE AUTENTICAR AL USUARIO';
                SET @o_MensajeTecnico =
                    CONCAT_WS(' - ', ERROR_PROCEDURE(),
                    ERROR_LINE(), ERROR_MESSAGE());

                SELECT
                    CAST(NULL AS INT) AS userId,
                    CAST(NULL AS VARCHAR(80)) AS userName,
                    CAST(NULL AS INT) AS userRolId
                WHERE 1 = 0;
            END CATCH;
        END;

        SELECT
            @o_Numero AS status_code,
            @o_MensajeUsuario AS message_user,
            @o_MensajeTecnico AS message_tech;

        RETURN;
    END;

    /* ACCION NO VALIDA */
    ELSE
    BEGIN
        SET @o_Numero = 405;
        SET @o_MensajeUsuario = 'ACCION NO VALIDA. USE I, U, S O L';
        SET @o_MensajeTecnico =
            'EL PROCEDIMIENTO NO TIENE HABILITADA ESA OPCION';

        SELECT
            @o_Numero AS status_code,
            @o_MensajeUsuario AS message_user,
            @o_MensajeTecnico AS message_tech;
    END;
END;
GO
