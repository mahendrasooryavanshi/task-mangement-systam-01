export interface TeamMemberInfo {
    memberId: string;
    isAdmin: boolean;
    user: {
        _id: string;
        firstName: string;
        lastName: string;
        email: string;
    } | null;
}

export interface TeamWithMembers {
    _id: string;
    title: string;
    createdAt?: Date;
    updatedAt?: Date;
    members: TeamMemberInfo[];
}
