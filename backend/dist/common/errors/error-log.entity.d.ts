export declare class ErrorLogEntity {
    id: string;
    path: string | null;
    method: string | null;
    actorUserId: string | null;
    message: string | null;
    stack: string | null;
    requestBody: Record<string, any> | null;
    createdAt: Date;
}
