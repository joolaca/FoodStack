export type CreateUserInput = {
    name: string;
    email: string;
    plainPassword: string;
};
export type CreateUserOverrides = Partial<CreateUserInput>;
export type CreateUserDbParams = {
    name: string;
    email: string;
    passwordHash: string;
};
