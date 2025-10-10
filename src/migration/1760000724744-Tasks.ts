import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class Tasks1760000724744 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // 1️⃣ Create enum type for task status
        await queryRunner.query(`
      CREATE TYPE "task_status_enum" AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED')
    `);

        // 2️⃣ Create the tasks table
        await queryRunner.createTable(
            new Table({
                name: "tasks",
                columns: [
                    {
                        name: "id",
                        type: "int",
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: "increment",
                    },
                    {
                        name: "description",
                        type: "varchar",
                        isNullable: false,
                    },
                    {
                        name: "due_date",
                        type: "timestamp",
                        isNullable: false,
                    },
                    {
                        name: "status",
                        type: "task_status_enum",
                        isNullable: false,
                        default: `'PENDING'`,
                    },
                    {
                        name: "assigneeId",
                        type: "int",
                        isNullable: true, // A task can exist without an assigned user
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

        // 3️⃣ Add the foreign key (relation with users table)
        await queryRunner.createForeignKey(
            "tasks",
            new TableForeignKey({
                columnNames: ["assigneeId"],
                referencedTableName: "users",
                referencedColumnNames: ["id"],
                onDelete: "SET NULL",
                onUpdate: "CASCADE",
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Drop FK first
        const table = await queryRunner.getTable("tasks");
        const foreignKey = table.foreignKeys.find(fk => fk.columnNames.indexOf("assigneeId") !== -1);
        if (foreignKey) {
            await queryRunner.dropForeignKey("tasks", foreignKey);
        }

        // Drop table and enum
        await queryRunner.dropTable("tasks");
        await queryRunner.query(`DROP TYPE "task_status_enum"`);
    }
}
