import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";

/** O HTML de uma rota pública, para scripts/generate-static-pages.mjs. */
export async function renderRoute(pathname: string): Promise<string> {
  const router = getRouter({
    history: createMemoryHistory({ initialEntries: [pathname] }),
    isServer: true,
  });
  await router.load();
  const status = router.state.statusCode;
  if (status !== 200) throw new Error(`${pathname} rendered with ${status}`);
  return renderToString(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}
