import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "./rootRoute";
import Login from "@/admin/pages/Login";


export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Login,
});
