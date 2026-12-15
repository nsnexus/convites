# NS Convites · Proposta de otimização

## Objetivo comercial

Ajudar quem chega pelo celular a escolher uma abertura, entender o valor e experimentar o convite antes de informar dados do pedido. Manter o compartilhamento por WhatsApp e permitir que o anfitrião encontre uma confirmação pelo nome.

## O que muda

- **Vitrine.** A página anterior reproduzia um vídeo na entrada e usava uma faixa horizontal de cartões. A nova capa apresenta três exemplos, com navegação manual. A grade carrega dez opções por vez. Categoria e busca se combinam. O visitante pode procurar “balao” e encontrar “Balão de sonhos”.
- **Preços.** O catálogo exibe os valores configurados para festa e casamento. A música personalizada permanece opcional. A regra de cobrança foi preservada.
- **Personalização.** A prévia usa o compositor do site para aplicar a foto no aparelho ou exibir um monograma de exemplo. O editor abre no modelo escolhido e oferece busca para trocar a abertura e atalhos entre etapas.
- **Depois da compra.** A página Pix identifica pagamento e compartilhamento. O convidado pode ir dos dados da festa direto à confirmação. Conta e painel filtram por nome e presença, sem mudar os totais ou a planilha. O administrador filtra modelos por nome e disponibilidade.
- **Desempenho.** A capa e a galeria usam imagens. Abrir a prévia solicita um vídeo por vez. A demonstração separada continua em um iframe com carregamento adiado. As fontes principais são servidas pelo site. Os convites podem carregar fontes próprias de cada tema.

## Coleção

30 aberturas ilustradas, em cinco famílias de seis. São MP4 verticais, 720 × 1280, 24 quadros por segundo, cinco segundos e sem áudio incorporado. Seis usam iniciais e 24 usam foto. Compartilham componentes de moldura e animação, com ilustrações e paletas próprias. A página após o vídeo reutiliza os estilos configuráveis do editor. São 57 modelos na base local criada pelas migrações. O total em produção depende dos cadastros e da visibilidade no D1.

## Como avaliar

Registrar uma linha de base de duas semanas e comparar duas semanas equivalentes depois do lançamento, segmentando celular e computador e mantendo a origem do tráfego comparável. Priorizar a taxa de pedidos pagos por sessão de vitrine. Acompanhar também aberturas de prévia, entradas no editor, pedidos iniciados e pagamentos confirmados, com deduplicação por pedido. Se houver muitas prévias e poucas edições, testar a posição do botão Personalizar. Se a perda ocorrer no Pix, medir o intervalo entre criação e confirmação antes de alterar a oferta.

Medir LCP, INP e CLS no percentil 75 em celular. Metas de referência de até 2,5 s, 200 ms e 0,1 respectivamente. Comparar bytes de vídeo antes da primeira interação, separando a demonstração. A instrumentação de produção e os resultados comerciais ainda não foram coletados. Evitar registrar fotos, nomes, endereços, tokens e dados de pagamento em ferramentas de análise.

## Homologação e publicação

1. Usar Cloudflare Pages com D1 e R2 de teste separados. Manter a pasta de saída public e as variáveis do projeto. Verificar o backup do D1 antes da implantação.
2. O admin chama /api/admin/instalar ao iniciar. O arquivo functions/_lib/migracoes.js já inclui 0009_colecao.sql. Conferir o histórico _migracoes e a inclusão dos 30 registros. Não misturar controladores de migração. Os INSERT OR IGNORE preservam registros existentes com o mesmo ID.
3. Testar uma festa com foto e um casamento com iniciais, inclusive em Safari e Android. Validar Pix e webhook em homologação, envio de e-mail, acesso do anfitrião, confirmação, exportação e abertura de um link anterior. Sem credenciais de teste, esses serviços externos continuam pendentes.
4. Publicar após validação. Para reverter o visual, restaurar a implantação anterior, preservando os vídeos de convites já vendidos. Desativar os novos modelos no admin se for preciso suspender vendas. Evitar excluir registros vinculados a pedidos.

## Manutenção

- python scripts/verificar_colecao.py valida migrações, catálogo e metadados via ffprobe.
- python scripts/colecao.py --render recria os arquivos da coleção com Pillow, NumPy, FFmpeg e fontes URW Base35. Sem --render, preserva os vídeos existentes e recompõe a migração e a lista de reserva a partir da base SQL local.
- python scripts/gerar_migracoes.py atualiza o instalador. python scripts/versionar.py atualiza os identificadores de cache de CSS e JS.
