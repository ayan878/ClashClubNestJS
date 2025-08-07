// import { createRoute } from "@tanstack/react-router";
// import { z } from "zod";
// import Wingo from "@/user/ColorGame/Wingo";
// import { colorGameRoute } from "./colorGameRoute";

// export const wingoGameRoute = createRoute({
//   getParentRoute: () => colorGameRoute,
//   path: "wingo-game",
//   component: Wingo,

//   validateSearch: z.object({
//     page: z.coerce.number().int().min(1).default(1),
//   }),
// });


// import { createRoute } from "@tanstack/react-router";
// import Wingo from "@/user/ColorGame/Wingo";
// import { colorGameRoute } from "./colorGameRoute";

// export const wingoGameRoute = createRoute({
//   getParentRoute: () => colorGameRoute,
//   path: "wingo-game",
//   component: Wingo,
// });

import { createRoute } from "@tanstack/react-router";
import { z } from "zod";
import Wingo from "@/user/ColorGame/Wingo";
import { colorGameRoute } from "./colorGameRoute";

export const wingoGameRoute = createRoute({
  getParentRoute: () => colorGameRoute,
  path: "wingo-game",
  component: Wingo,
  validateSearch: z.object({
    page: z.coerce.number().int().min(1).default(1),
  }),
});
