export type User = {
  id?: string;
  name: string;
  email: string;
};

export type AuthLoginResponse = {
  accessToken?: string;
  token?: string;
  user?: User;
};
