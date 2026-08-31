export type User = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string | null;
  phone: string | null;
  role: "ADMIN" | "MANAGER" | "OPERATOR";
};

export type TabParamList = {
  Home: {
    user: User;
  };
  Trips: undefined;
};