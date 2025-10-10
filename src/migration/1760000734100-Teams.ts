import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class Teams1760000734100 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // 1️⃣ Create teams table
        await queryRunner.createTable(
            new Table({
                name: "teams",
                columns: [
                    {
                        name: "id",
                        type: "int",
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: "increment",
                    },
                    {
                        name: "name",
                        type: "varchar",
                        isNullable: false,
                    },
                    {
                        name: "createdAt",
                        type: "timestamp",
                        default: "CURRENT_TIMESTAMP",
                    },
                    {
                        name: "updatedAt",
                        type: "timestamp",
                        default: "CURRENT_TIMESTAMP",
                        onUpdate: "CURRENT_TIMESTAMP",
                    },
                ],
            })
        );

        // 2️⃣ Create join table for many-to-many: team_members_user
        await queryRunner.createTable(
            new Table({
                name: "team_members_user",
                columns: [
                    {
                        name: "teamId",
                        type: "int",
                        isPrimary: true,
                    },
                    {
                        name: "userId",
                        type: "int",
                        isPrimary: true,
                    },
                ],
            })
        );

        // 3️⃣ Add foreign keys for join table
        await queryRunner.createForeignKey(
            "team_members_user",
            new TableForeignKey({
                columnNames: ["teamId"],
                referencedTableName: "teams",
                referencedColumnNames: ["id"],
                onDelete: "CASCADE",
                onUpdate: "CASCADE",
            })
        );

        await queryRunner.createForeignKey(
            "team_members_user",
            new TableForeignKey({
                columnNames: ["userId"],
                referencedTableName: "users",
                referencedColumnNames: ["id"],
                onDelete: "CASCADE",
                onUpdate: "CASCADE",
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Drop foreign keys first
        const joinTable = await queryRunner.getTable("team_members_user");
        joinTable.foreignKeys.forEach(async (fk) => {
            await queryRunner.dropForeignKey("team_members_user", fk);
        });

        // Drop join table
        await queryRunner.dropTable("team_members_user");

        // Drop teams table
        await queryRunner.dropTable("teams");
    }
}
