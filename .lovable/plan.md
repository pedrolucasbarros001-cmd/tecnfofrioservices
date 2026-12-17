# Masterização da interface e UX — sistema inteiro, por fases

## Objetivo
Melhorar a leitura, a hierarquia e a interação no computador e telemóvel, preservando as rotinas de dono, secretária e técnicos. Começar pelo Dashboard e validar cada fase antes de alargar as alterações.

O aparelho deve ganhar importância na experiência, sem tornar o seu mapeamento uma barreira à criação ou continuação do trabalho. Esta revisão não aprova a unificação de Orçamentar com Orçamentos nem a substituição dos formulários por um único fluxo.

## Referências e critérios
- **Emil Kowalski / Design Engineering:** detalhes de interação, resposta imediata, estabilidade visual, transições interrompíveis e efeitos proporcionais à frequência de utilização.
- **Design UI/UX Apps, versão enviada:** hierarquia, ações reconhecíveis, informação progressiva, bordas transparentes e coerência entre texto, ícones e espaçamento.
- **Motion Design:** coerência de duração e movimento; usar apenas o que ajuda uma ferramenta de trabalho. Não impor animação ambiente ou três camadas de movimento a cada interação.
- **Engenharia Web Segura:** preservar autorização e acesso privado; distinguir hipótese de falha reproduzida. Não abrir ficheiros ou enfraquecer permissões para facilitar a apresentação.
- **Higgsfield Website:** aproveitar composição e direção visual, não a estrutura de loja, imagens geradas, efeitos de campanha ou reconstrução em HTML estático.

Quando uma skill contradizer o projeto, prevalecem as suas regras: modo claro, azul #2B4F84, cantos base de 0,5 rem, cores semânticas em HSL e conteúdos em pt-PT. Não trocar a tecnologia nem instalar bibliotecas apenas para reproduzir um efeito.

## Base confirmada e limites
A leitura confirmou dez cartões operacionais no Dashboard, com destinos próprios, superfícies azuis dominantes e contadores de 700 ms. Existem secções de ação, financeiro, evolução, conversão, clientes, gargalos, equipa e histórico, além de estilos partilhados de interação e redução de movimento.

O Dashboard é exclusivo do dono. Há ficha de cliente com aparelhos, seleção rápida no formulário de serviço, quatro formulários distintos de criação, fichas com evidências e pagamentos, e detalhe de qualidade expansível na Performance. Existem testes destes fluxos.

Este levantamento por código não é uma auditoria visual completa. Não foram consultados dados reais: valores, políticas ativas e qualidade dos registos continuam por verificar quando forem relevantes.

## Fase 1 — Auditoria transversal e primeiro refinamento do Dashboard

### 1.1 Mapear antes de alterar
Inventariar os ecrãs e percursos por perfil: acesso, navegação, clientes/aparelhos, criação, execução técnica, oficina/peças, comercial, pagamentos, evidências, impressão, Performance e preferências.

Para cada percurso, registar:
- Tarefa, ponto de entrada, informações necessárias e ação final.
- Elementos que devem ficar visíveis e detalhes secundários.
- Interrupções, repetições, problemas de leitura e limitações no telemóvel.
- Evidência: código, observação no ecrã ou hipótese ainda por verificar.
- Prioridade e proposta separada entre apresentação e alteração funcional.

Não classificar campos parecidos como redundantes sem entender a finalidade de cada fluxo. Não corrigir lógica ou segurança por iniciativa desta revisão visual: apresentar separadamente o que exigir mudança funcional.

### 1.2 Organizar os dez cartões sem inventar indicadores
Manter os nomes, contagens, filtros e destinos atuais. Agrupar visualmente:

| Grupo | Cartões existentes |
| --- | --- |
| Intervenções | Aberto; Em Execução |
| Oficina e peças | Oficina; Pedir Peça; Espera Peça; Concluídos Oficina |
| Comercial e encerramento | Orçamentar; Em Débito; Orçamentos; Finalizados |

Os grupos são auxiliares de leitura, não novos estados ou somas. Não criar Atrasados, Por faturar ou Aguardando Aprovação como cartões adicionais. Não somar os indicadores para apresentar um total ativo: as contagens podem sobrepor-se.

### 1.3 Hierarquia do resto do Dashboard
- Cabeçalho compacto, sem repetir números dos cartões.
- Cartões operacionais com superfície clara, números legíveis e azul reservado para ênfase.
- Centro de Ação como acompanhamento de casos concretos; não repetir a mesma lista noutra secção.
- Gestão organizada em blocos de financeiro, evolução/comercial e clientes/eficiência, reutilizando informação existente e indicando os períodos.
- Gargalos separados dos casos de ação; histórico preservado numa área secundária reconhecível.
- Computador: composição em colunas quando o conteúdo permitir. Telemóvel: leitura vertical e cartões em duas colunas, sem deslocamento horizontal da página.
- Valores reais apresentados sem uma contagem longa desde zero; respeitar também a redução de movimento nas animações feitas por JavaScript.

Não mudar fórmulas nem acrescentar indicadores nesta fase. Se a auditoria questionar uma métrica, documentar a definição e verificar a origem antes de propor uma correção.

### 1.4 Acabamento e interação
Bordas finas translúcidas, sombras discretas em camadas, cantos coerentes com os tokens atuais, números tabulares e foco visível. Pressão curta ao toque, elevação apenas com rato e transições de aproximadamente 120–220 ms nas interações frequentes.

Cartões navegáveis devem funcionar com teclado e mostrar o seu propósito. Evitar cascatas longas, grandes deslocações, animações repetidas a cada atualização e efeitos que atrasem a ação. Não usar cor como único sinal de urgência nem criar urgência sem uma regra já confirmada.

**Ponto de validação:** apresentar o Dashboard no computador e telemóvel; validar organização e intensidade do acabamento antes de o aplicar aos restantes ecrãs.

## Fase 2 — Navegação, listas e fichas
Aplicar a linguagem validada a Geral, Oficina, Clientes, ecrãs da secretária e listas dos técnicos.
- Uniformizar títulos, filtros, pesquisa, ações e estados de carregamento/vazio/erro.
- Dar maior destaque ao cliente e aparelho nas fichas, mantendo ações e permissões atuais.
- Separar leitura operacional, financeira e evidências sem esconder a ação necessária ao trabalho.
- Preservar abertura de fichas, fecho de janelas, foco, scroll, notificações e aviso de novidade.
- Afinar miniaturas e galeria de fotografias sem alterar acesso privado, assinatura de URLs ou regras de upload.

**Ponto de validação:** percorrer pesquisa → ficha → ação → regresso à lista em cada perfil abrangido.

## Fase 3 — Aparelhos e formulários de criação
Auditar os casos de cliente novo, cliente existente sem aparelho, cliente com aparelhos e dados incompletos. Usar essa análise para melhorar apresentação, reconhecimento do aparelho e seleção, sem substituir os quatro formulários.

Primeiro, organizar os campos atuais em blocos claros e melhorar a seleção já existente. Depois, apresentar uma proposta funcional específica para levar a seleção/criação opcional de aparelhos a orçamento, instalação e entrega.

Essa extensão só será executada após validar associações, gravação, reutilização e prevenção de duplicados. Não confundir aparelhos semelhantes com o mesmo aparelho, nem apresentar um histórico como completo quando só existem dados parciais. Não fazer conversão em massa de registos nesta revisão.

**Ponto de validação:** criar ou selecionar um aparelho sem sair do fluxo, continuar quando permitido pelos requisitos atuais e confirmar que trocar de cliente não transporta o rascunho anterior.

## Fase 4 — Comercial e execução técnica
- Melhorar a leitura de artigos, peças, mão de obra, IVA, descontos e totais nas superfícies existentes.
- Preservar a página Orçamentos do dono em termos de organização e funcionamento; só aplicar acabamento coerente, sem redesenho estrutural não solicitado.
- Tornar origem do serviço, finalidade de seguro e ligação ao aparelho reconhecíveis onde os dados o permitirem.
- Afinar os passos técnicos de visita, oficina, instalação e entrega, mantendo sequência, assinaturas, fotografias, peças e pagamentos obrigatórios atuais.
- Manter Orçamentar e Orçamentos separados. A discussão sobre uma superfície comercial unificada fica fora desta execução.

**Ponto de validação:** orçamento normal e de seguro, conversão para assistência, precificação, registo/validação de pagamento e evidências, sem alterações inesperadas de estado ou valor.

## Fase 5 — Consistência final e preparação para adaptação
Rever Performance, colaboradores, perfil, preferências, entrada e monitor quanto à linguagem visual. Preservar as seis métricas no detalhe dos técnicos, sem novos indicadores redundantes.

Inventariar referências fixas à empresa e pontos que uma futura adaptação exigiria. Não implementar multiempresa, novos planos, subscrições, limpeza de dados ou alteração de domínio neste trabalho. Documentos de impressão ficam preservados; qualquer alteração visual neles terá validação própria.

**Ponto de validação:** consistência entre perfis e lista clara do que pode ser personalizado numa futura venda.

## Detalhes técnicos
- Preservar React/Vite, React Router, Tailwind v3, consultas, chaves e invalidações atuais.
- Centralizar materiais e movimento em `src/index.css` e nas primitivas existentes; proteger impressão.
- Ler os guias de pasta antes de editar; evitar migrações, novas consultas e canais em tempo real por motivos visuais.
- Alterações delimitadas por fase, com testes relevantes e possibilidade de restaurar os ficheiros sem mexer nos dados.

## Verificação e critérios de conclusão
- Observar o estado inicial; testar cada fase a 1280×1800 e 428×792, com teclado, foco, scroll, toque, conteúdo longo e redução de movimento.
- Confirmar os mesmos destinos e contagens nos dez cartões.
- Executar os testes relevantes de aparelhos, conversão/seguro, preços, pagamentos, imagens e contactos de impressão. Acrescentar testes pequenos para regras funcionais alteradas.
- Exercitar gravações num ambiente de teste autorizado, sem criar pagamentos ou serviços reais para avaliar apresentação.
- Corrigir erros após a última alteração antes de concluir a fase.
- Sem sessão autenticada, declarar a validação pendente: testes isolados não comprovam a experiência real.
- Validar cada fase antes de avançar para a seguinte.

## Fora do âmbito
Unificação comercial, novos estados ou fórmulas, alteração de permissões, abertura de ficheiros privados, migração de tecnologia, geração de media, importação/conversão em massa de aparelhos e implementação multiempresa. Uma falha funcional encontrada será descrita com evidência e tratada numa correção delimitada, não escondida no redesign.
