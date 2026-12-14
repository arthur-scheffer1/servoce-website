import Link from "next/link";

export default function NaoEncontrada() {
  return (
    <main className="wrap flex min-h-svh flex-col items-center justify-center gap-4 text-center">
      <p className="sobretitulo">erro 404</p>
      <h1 className="text-3xl font-black sm:text-4xl">Página não encontrada</h1>
      <p className="text-lg text-suave">O endereço que você acessou não existe ou mudou de lugar.</p>
      <Link href="/" className="btn btn-primario mt-4">
        Voltar para o início
      </Link>
    </main>
  );
}
