import Elysia from "elysia";

export const AuthMiddlewareAdapter = () => {
  return new Elysia().resolve(async (req) => {
    return {
      user: {
        id: "123",
        name: "John Doe",
        email: "john.doe@example.com",
      },
    };
  });
};
