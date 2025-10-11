import { TaskStatus } from "../entity/task.entity";

export interface TaskFilter {
    status?: TaskStatus;
    page?: number;
    limit?: number;
}
