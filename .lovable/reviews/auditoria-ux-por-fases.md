# Auditoria transversal — levantamento inicial

Leitura de código, não certificação de funcionamento nem auditoria visual autenticada. A sessão automática é indisponível no Supabase externo. Não foram alterados dados, permissões ou regras financeiras.

| Área / perfis | Percurso atual confirmado | Observação e proposta | Prioridade / validação |
| --- | --- | --- | --- |
| Dashboard / dono | Dez cartões → destinos operacionais; secções de gestão e histórico | Superfícies igualmente saturadas dificultavam a hierarquia; agrupamento sem novas métricas e contadores imediatos | P1; primeira experiência a validar |
| Navegação / equipa | AppLayout → menu por perfil → listas e fichas | Já existe cabeçalho nativo e movimento; afinar por área, sem acrescentar camadas globais | P2; sessão real pendente |
| Clientes / dono e secretária | Lista → ficha global → serviços, orçamentos e aparelhos | Tornar identificação do aparelho mais reconhecível; preservar reset do editor ao trocar cliente | P2; regressão do editor existente |
| Aparelhos / criação | ApplianceQuickPick em CreateServiceModal; customer_appliances na ficha | Seletor devolve vazio em erro e limita a 20 aparelhos; não prova ausência de aparelhos. Estudar estado de erro e pesquisa antes de extensão aos outros formulários | P3; proposta funcional separada |
| Criação / administração | Serviço, instalação, entrega e orçamento em formulários distintos | Organizar blocos sem fundir finalidades. A semelhança de campos não prova redundância | P3; gravação e rascunhos a verificar |
| Serviço / equipa | Ficha → cliente, técnica, financeiro, fotos, assinaturas e histórico | Afinar leitura e ações sem esconder passos obrigatórios | P2/P4; percurso real pendente |
| Comercial / perfis autorizados | Orçamentar → SetPriceModal; Orçamentos → detalhe/conversão | Preservar listas e distinções; melhorar legibilidade de artigos e ligação de seguro | P4; testes de conversão/seguro existentes |
| Técnicos | Serviços/oficina → visita, oficina, instalação ou entrega | Afinar ações táteis e janelas sem mudar execução, fotos, pagamento ou assinatura | P4; sessão técnica pendente |
| Evidências / equipa | SignedImage e galeria; carregamento privado | Não enfraquecer acesso ou repetir correções já feitas; rever miniaturas e recuperação no ecrã | P2; fotos reais pendentes |
| Performance / dono | Cartão do técnico → detalhe de qualidade e eficiência | Manter métricas expansíveis e período; não repetir indicadores operacionais | P5; visual pendente |
| Impressão | Rotas dedicadas fora de AppLayout | Preservar layouts e contactos; alterações futuras têm teste próprio | Proteção de regressão |
| Entrada, preferências, perfil, colaboradores, monitor | Rotas próprias com acessos distintos | Revisão visual detalhada pendente; não alterar contas ou permissões neste redesign | P5 |

## Critérios comuns
Bordas finas, sombras discretas, azul institucional, modo claro, raio base de 0,5 rem, números tabulares, foco visível e ações acessíveis ao toque. Nenhum efeito deve atrasar utilização frequente.

## Limites
Não há confirmação de valores ou políticas ativas a partir deste levantamento. A extensão funcional dos aparelhos e qualquer reorganização comercial exigem análise própria. As fases seguintes aguardam validação do Dashboard conforme o plano aprovado.
