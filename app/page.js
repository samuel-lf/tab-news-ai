import { Suspense } from "react";
import ConfettiEffect from "./ConfettiEffect";

export const dynamic = "force-dynamic";

const TABNEWS_CONTENTS_API =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";
const FETCH_TIMEOUT_MS = 5000;
const REVALIDATE_SECONDS = 60;

const numberFormatter = new Intl.NumberFormat("pt-BR");

const statsFallback = (
  <strong
    className="stats-value stats-value-loading"
    aria-busy="true"
    aria-label="Carregando total de conteúdos"
  >
    ...
  </strong>
);

async function getTotalPublishedContents() {
  try {
    const response = await fetch(TABNEWS_CONTENTS_API, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    const totalHeader = response.headers.get("x-pagination-total-rows");
    void response.body?.cancel().catch(() => {});

    if (!response.ok) {
      return null;
    }

    const total = Number.parseInt(totalHeader ?? "", 10);

    return Number.isNaN(total) ? null : total;
  } catch {
    return null;
  }
}

async function TotalPublishedContents() {
  const totalContents = await getTotalPublishedContents();
  const formattedTotal =
    totalContents !== null ? numberFormatter.format(totalContents) : null;

  return (
    <strong className="stats-value">
      {formattedTotal ?? "Indisponível no momento"}
    </strong>
  );
}

export default function HomePage() {
  return (
    <main className="page">
      <ConfettiEffect />

      <section className="card">
        <span className="badge">TabNews</span>

        <h1 className="title">Em Construção</h1>

        <p className="description">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>

        <div className="stats">
          <span className="stats-label">
            Total de conteúdos publicados no TabNews
          </span>
          <Suspense fallback={statsFallback}>
            <TotalPublishedContents />
          </Suspense>
        </div>

        <a
          className="official-link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Acessar o site oficial do TabNews
        </a>
      </section>
    </main>
  );
}
