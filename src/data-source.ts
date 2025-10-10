import "reflect-metadata"
import { DataSource } from "typeorm"
import { User } from "./modules/users/entities/user.entity"
import { Task } from "./modules/tasks/entities/task.entity"
import { Team } from "./modules/teams/entities/team.entity"
import { AccessToken } from "./database/entities/accessToken.entity"
import { RefreshToken } from "./database/entities/refreshToken.entity"


export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "password",
    database: "taskdb",
    synchronize: true,
    logging: false,
    entities: [AccessToken, RefreshToken, User, Task, Team,],
    migrations: ['src/migrations/*.ts'],
    subscribers: [],
})



AppDataSource.initialize()
    .then(() => console.log("Data Source has been initialized!"))
    .catch((error) => console.error("Error during Data Source initialization", error));
