import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class AccessToken1760004156518 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'access_tokens',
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
            'access_tokens',
            new TableForeignKey({
                columnNames: ['userId'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'CASCADE',
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable('access_tokens');
        const fk = table.foreignKeys.find(f => f.columnNames.indexOf('userId') !== -1);
        if (fk) await queryRunner.dropForeignKey('access_tokens', fk);

        await queryRunner.dropTable('access_tokens');
    }

}
