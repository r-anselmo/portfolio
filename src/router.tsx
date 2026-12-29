import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import type { RouterHistory } from "@tanstack/react-router";
import { NotFoundComponent } from "./routes/__root";
import { routeTree } from "./routeTree.gen";

export const getRouter = (
  server: { history?: RouterHistory; isServer?: boolean } = {},
) => {
  const queryClient = new QueryClient();

  const router = createRouter({
    ...server,
    routeTree,
    context: { queryClient },
    defaultNotFoundComponent: NotFoundComponent,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
