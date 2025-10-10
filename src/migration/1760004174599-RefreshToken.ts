import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class RefreshToken1760004174599 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {

        await queryRunner.createTable(
            new Table({
                name: 'refresh_tokens',
                columns: [
                    { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
                    { name: 'token', type: 'varchar', isNullable: false },
                    { name: 'expire_at', type: 'timestamp', isNullable: false },
                    { name: 'userId', type: 'int', isNullable: false },
                    { name: 'created_at', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                    { name: 'updated_at', type: 'timestamp', default: 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
                ],
            })
        );

        await queryRunner.createForeignKey(
            'refresh_tokens',
            new TableForeignKey({
                columnNames: ['userId'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'CASCADE',
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {

        const table = await queryRunner.getTable('refresh_tokens');
        const fk = table.foreignKeys.find(f => f.columnNames.indexOf('userId') !== -1);
        if (fk) await queryRunner.dropForeignKey('refresh_tokens', fk);

        await queryRunner.dropTable('refresh_tokens');
    }

}
