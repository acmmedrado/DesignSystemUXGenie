/**
 * JourneyGrid.tsx
 * 
 * O único componente com scroll (horizontal).
 * O resto da tela é fixo.
 */

export function JourneyGrid() {
  return (
    <div
      className="
        w-full
        flex-1
        overflow-x-auto
        overflow-y-hidden
        scroll-smooth
        custom-scrollbar
        min-h-0
        whitespace-nowrap
        bg-white
        rounded-[8px]
        p-6
      "
    >
      {/* Wrapper interno do conteúdo horizontal */}
      <div className="inline-grid gap-y-6" style={{ gridTemplateColumns: "200px repeat(4, 300px)" }}>
        {/* Cabeçalho */}
        <div className="col-span-5 flex text-[var(--dark-charcoal)] font-semibold">
          <div className="w-[200px] p-3">Etapa</div>
          {["Descoberta", "Exploração", "Decisão", "Adoção"].map((fase) => (
            <div key={fase} className="w-[300px] p-3 text-center">
              {fase}
            </div>
          ))}
        </div>

        {/* Linhas */}
        <div className="flex">
          <div className="w-[200px] p-3 font-medium text-[var(--dark-charcoal)] bg-[var(--ghost-white)]">
            Sentimentos
          </div>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-[300px] p-3 text-[var(--dark-charcoal)]">
              😊 Exemplo {i + 1}
            </div>
          ))}
        </div>

        <div className="flex">
          <div className="w-[200px] p-3 font-medium text-[var(--dark-charcoal)] bg-[var(--ghost-white)]">
            Pontos de dor
          </div>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-[300px] p-3 text-[var(--dark-charcoal)]">
              ❗ Dor {i + 1}
            </div>
          ))}
        </div>

        <div className="flex">
          <div className="w-[200px] p-3 font-medium text-[var(--dark-charcoal)] bg-[var(--ghost-white)]">
            Oportunidades
          </div>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-[300px] p-3 text-[var(--dark-charcoal)]">
              💡 Ideia {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
