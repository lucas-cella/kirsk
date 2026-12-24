const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

async function fetchCount() {
  try {
    const response = await fetch(CONTENTS_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;

    // O total de conteúdos vem no cabeçalho de paginação, não no corpo.
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return total > 0 ? total : null;
  } catch {
    return null;
  }
}

export default async function TabNewsCount() {
  const count = await fetchCount();

  if (count === null) {
    return "Não foi possível consultar o TabNews agora.";
  }

  return (
    <>
      <strong>{count.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}
