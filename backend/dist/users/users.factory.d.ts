import { CreateUserInput, CreateUserOverrides } from "./users.types";
export declare class UsersFactory {
    private sequence;
    private nextSequence;
    private generateName;
    private generateEmail;
    private generatePassword;
    buildCreateUserInput(overrides?: CreateUserOverrides): CreateUserInput;
}
