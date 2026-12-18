# Roadmap

- [x] Ajustar Intervenções para cartões verticais e detalhe ao passar o rato com mês/ano e receita exclusiva desse mês; sem alterar os cálculos existentes.

- [x] Fase 1: levantamento transversal por código e reorganização visual do Dashboard sem mudar métricas ou permissões.
- [ ] Validar Dashboard com o utilizador antes das fases 2–5; verificação autenticada bloqueada pela sessão externa.
- [ ] Fases 2–5: navegação/fichas, aparelhos/criação, comercial/técnicos e consistência final — aguardam validação da fase anterior conforme o plano aprovado.

- [x] Orçamentos de seguro identificados na listagem e ligados na ficha da assistência; escolha reposta no fluxo de visita. TF-01776 finalizado associa ORC-01755/ORC-01754; testes de seleção, listagem e impressão passam. Verificação visual autenticada indisponível no Supabase externo.

- [x] Transferir integralmente artigos, IVA, descontos e mão de obra ao converter orçamentos; assistências antigas legíveis na edição, impressão e fluxo técnico; 50 testes passam, confirmação com sessão real pendente.

- [x] Eliminar timeouts de fotografias privadas: comparação UUID indexada em fotos, assinaturas e anexos; teste real das dez fotos TF-01472/TF-00606 passou nos três perfis em menos de cinco segundos, com recusa de monitor, visitante, conta sem função e ficheiros sem ligação.
- [x] Reservar dimensões e carregamento visível na ampliação; galeria verificada com imagens de teste a 428x792 e 1280x1800, navegação funcional e sem erros; confirmação das imagens reais na interface continua bloqueada pela sessão externa.

- [x] Fotografias: cinco ficheiros do TF-00606 confirmados; carregamento recupera após sessão/restabelecimento da ligação, caminhos privados suportados e botão para repetir em caso de falha; 11 testes passam, acesso autenticado continua não verificado.

- [x] Corrigir duplicação ao validar pagamentos e impedir registos com saldo desatualizado; regressões do modal passam.
- [x] Cruzar registos do técnico e corrigir o pagamento duplicado confirmado no TF-01472; original de 125 € preservado e duplicado arquivado no histórico.
- [x] Atualizar fotografias ao abrir fichas, invalidar consultas especializadas e renovar links privados; cinco ficheiros do TF-00606 confirmados existentes.
- [ ] Confirmar fotografias e pagamentos na sessão real — bloqueado: o Supabase externo não disponibiliza sessão de teste; testes automáticos passam, visualização autenticada não verificada.

- [x] Corrigir os 18 avisos selecionados: nova análise confirma resolução; testes de permissões e propriedade executados na base de dados; teste visual de anexos bloqueado pela autenticação externa.

- [x] Corrigir criação de orçamento para seguro: IVA escolhido preservado, orçamento abre após guardar na Geral e assistência concluída mantém-se; testes passam, verificação com sessão real bloqueada pela autenticação externa

- [x] Corrigir Dashboard e Performance: cartões/filtros preservados, gestão sem contagens repetidas; testes passam; validação autenticada continua bloqueada

- [x] Fase 2: janelas inferiores no telemóvel e centradas no computador; seleção, confirmações, Escape e navegação verificados a 1280, 428 e 375 px; ferramentas especiais preservadas
- [x] Refinar a base visual partilhada (controlos, janelas, carregamentos e navegação); controlos verificados a 1280, 428 e 375 px
- [ ] Verificar páginas e fluxos com sessão real de cada perfil — bloqueado: autenticação externa não disponível para testes neste projeto

- [x] Redução de custos Supabase (contagens no servidor, compressão de fotos, TV por polling)
- [x] Lembrete de renovação mais eficaz: níveis de urgência + aviso ao abrir (1x/dia, só dono)
- [x] Ficha do cliente: separador de orçamentos (dono e secretaria)
- [x] Aparelhos do Cliente: aba e sugestões existentes; fora desta correção
- [x] Painel de Saúde e vista de Técnicos: alinhados com a regra posterior de não duplicar cartões
- [x] Dashboard alinhado com a regra posterior: gestão complementar, permissões e fluxos existentes preservados
- [ ] Disponibilizar análises de qualidade da equipa — bloqueado: funções de análise não existem no Supabase ligado; não criar dados fictícios nem alterar permissões nesta correção
