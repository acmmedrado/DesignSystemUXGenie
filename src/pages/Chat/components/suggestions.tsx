type SuggestionsProps = {
  onSuggestionClick: (text: string) => void;
};

export function Suggestions({ onSuggestionClick }: SuggestionsProps) {
  const suggestions = [
    {
      text: "Como você normalmente lida com [problema central que o produto ou serviço tenta resolver]?",
    },
    {
      text: "O que costuma te incomodar mais quando está tentando [realizar a ação]?",
    },
    {
      text: " Me conta sobre a última vez que você tentou resolver isso — deu certo? O que dificultou?",
    },
    {
      text: "Quando você encontra uma ferramenta nova para te ajudar com isso, o que mais chama sua atenção?",
    },
    {
      text: "Que tipo de solução já tentou no passado e acabou abandonando? Era de forma digital?",
    },
    {
      text: "O que você sente que ainda falta nas soluções que já experimentou, poderia descrever?",
    },
  ];

  return (
    <div className="flex flex-row flex-wrap gap-4 items-center justify-center">
      {suggestions.map((suggestion, index) => (
        <div
          key={index}
          className="py-5 px-6 w-[250px] flex typo-body-2 rounded-[12px] border border-[var(--platinum)] text-[var(--philippine-grey)] h-[116px] cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => onSuggestionClick(suggestion.text)}
        >
          {suggestion.text}
        </div>
      ))}
    </div>
  );
}
