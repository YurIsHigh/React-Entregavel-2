# Biblioteca de Componentes UI com React e Tailwind CSS

Projeto desenvolvido com React, **Vite** e **Tailwind CSS**, focado na criação de uma biblioteca de componentes reutilizáveis (`Card`, `Button`, `Badge`, `Input` e `Alert`) estilizados dinamicamente por meio de `props`.

## REFLEXÃO

Vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React

#### VANTAGENS

1. **Colocalização (Estilo junto da estrutura):** No React, cada componente encapsula sua lógica e seu JSX. O Tailwind permite manter a estilização no mesmo arquivo, eliminando a necessidade de alternar constantemente entre arquivos `.jsx` e `.css`.
2. **Fim dos conflitos de nomenclatura:** Não é preciso inventar nomes de classes complexos (como metodologias BEM) nem correr o risco de uma regra CSS global vazar e quebrar outro componente acidentalmente.
3. **Consistência visual (Design System):** Espaçamentos, cores, bordas e tipografia seguem uma escala padronizada (`p-4`, `text-sm`, `rounded-lg`), facilitando a criação de variações visuais via `props` sem duplicação de código CSS.
4. **Bundle final otimizado:** Em produção, o Tailwind gera apenas as classes utilitárias que foram efetivamente usadas no projeto, evitando o acúmulo de CSS morto comum em folhas de estilo tradicionais.

#### DESVANTAGENS

1. **Poluição visual no JSX:** Componentes com muitos estados (hover, focus, responsividade e dark mode) podem gerar strings longas de classes, dificultando a leitura rápida da estrutura HTML/JSX.
2. **Curva de aprendizado inicial:** É necessário memorizar a sintaxe das classes utilitárias do framework, mesmo para quem já domina CSS puro.
3. **Limitação com classes dinâmicas interpoladas:** O compilador do Tailwind exige nomes de classes completos no código estático, impedindo concatenações dinâmicas parciais (como `` `bg-${cor}-500` ``) e exigindo mapeamentos explícitos de objetos para variantes.
