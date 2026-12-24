import { Suspense } from "react";
import PageConfetti from "./page-confetti";
import TabNewsCount from "./tabnews-count";

export default function Page() {
  return (
    <main>
      <PageConfetti />
      <h1>Meu playground particular!</h1>
      <p>
        <Suspense fallback="Consultando o TabNews…">
          <TabNewsCount />
        </Suspense>
      </p>
      <a className="button" href="https://www.tabnews.com.br">
        Acessar o TabNews
      </a>
    </main>
  );
}
