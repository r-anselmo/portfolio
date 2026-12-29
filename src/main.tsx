import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { setUpAnalytics } from "./lib/analytics";
import { getRouter } from "./router";
import "./styles.css";

setUpAnalytics();

const router = getRouter();
const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

// As páginas públicas já chegam com o conteúdo no HTML: a rota precisa estar
// carregada antes para o React assumir o que está na tela sem redesenhar.
if (container.hasChildNodes()) {
  router.load().then(() => {
    // O que a hidratação do TanStack Start faria. `ssr`: o HTML veio pronto;
    // sem isso a estrutura muda e o React descarta a página. O resto marca a
    // chegada como concluída; sem isso, voltar e recarregar perdem a rolagem.
    router.ssr = { manifest: undefined };
    router.stores.status.set("idle");
    router.stores.resolvedLocation.set(router.stores.location.get());
    // O HTML já restaurou a rolagem. Quem rolou antes de o script chegar
    // continua onde está, em vez de voltar ao topo.
    router._scroll.next = false;
    hydrateRoot(container, app);
  });
} else {
  createRoot(container).render(app);
}
