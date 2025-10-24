# 🧠 NEURA X - Jogo de Treinamento Cerebral

## 🎯 Sobre o Projeto

**NEURA X** é um aplicativo web de treinamento cerebral com 4 modos de jogo únicos, sistema de ranking, conquistas e integração completa com pagamentos. Desenvolvido com React, TypeScript e Supabase.

## 🚀 Funcionalidades

### 🎮 Modos de Jogo
- **Cerebral** - Treinamento de memória e concentração
- **Reflex** - Teste de reflexos e velocidade
- **Hybrid** - Combinação de habilidades
- **Focus** - Meditação e foco

### 💰 Sistema de Pagamentos
- **Premium Mensal** - R$ 9,90/mês
- **NeuroCoins** - Moeda virtual (100, 300, 1000, 3000)
- **Integração Cakto** - PIX, Cartão, Boleto
- **Webhooks** - Processamento automático

### 🏆 Sistema de Conquistas
- **12 conquistas** pré-definidas
- **Sistema de progresso** automático
- **Recompensas** em NeuroCoins
- **Categorias** organizadas

### 👥 Recursos Sociais
- **Sistema de amigos**
- **Rankings globais**
- **Convites e amizades**
- **Perfis personalizados**

## 🛠️ Tecnologias

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS
- **Backend:** Supabase (PostgreSQL)
- **Pagamentos:** Cakto API
- **Deploy:** Vercel
- **Build:** Vite

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Conta Supabase
- Conta Cakto (para pagamentos)

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/neura-x.git
cd neura-x
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env.local`:
```env
VITE_SUPABASE_URL=https://tyqqzoywklsnbozuewsx.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_supabase
VITE_CAKTO_API_KEY=sua_chave_cakto
```

### 4. Execute o projeto
```bash
npm run dev
```

## 🗄️ Configuração do Banco de Dados

### 1. Execute o Schema SQL
No SQL Editor do Supabase, execute o script de migração:

```sql
-- Copie e cole o conteúdo do arquivo SUPABASE-SCHEMA.sql
-- Execute no SQL Editor do Supabase
```

### 2. Verifique as Tabelas
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';
```

## 🚀 Deploy no Vercel

### 1. Conecte com GitHub
- Faça push do código para GitHub
- Conecte o repositório no Vercel

### 2. Configure as Variáveis
No painel do Vercel, adicione:
```
VITE_SUPABASE_URL=https://tyqqzoywklsnbozuewsx.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
VITE_CAKTO_API_KEY=sua_chave_cakto
```

### 3. Deploy Automático
- O Vercel fará deploy automático
- URL será gerada automaticamente

## 📱 Estrutura do Projeto

```
neura-x/
├── components/          # Componentes React
│   ├── icons/          # Ícones SVG
│   ├── games/          # Jogos
│   └── screens/        # Telas principais
├── data/               # Dados iniciais
├── hooks/              # Custom hooks
├── types/              # Tipos TypeScript
├── utils/              # Utilitários
├── api/                # API endpoints
└── dist/               # Build de produção
```

## 🎮 Como Jogar

### 1. **Criar Conta**
- Faça login com Google/Facebook
- Crie seu nickname único
- Complete o tutorial inicial

### 2. **Escolher Modo**
- **Cerebral:** Memória e concentração
- **Reflex:** Velocidade e reflexos
- **Hybrid:** Combinação de habilidades
- **Focus:** Meditação e foco

### 3. **Ganhar Pontos**
- Complete jogos para ganhar pontos
- Suba de nível automaticamente
- Desbloqueie conquistas

### 4. **Sistema Premium**
- Compre Premium para recursos exclusivos
- Adquira NeuroCoins para itens especiais
- Acesse estatísticas avançadas

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento
npm run build        # Build de produção
npm run preview      # Preview do build
```

## 📊 Funcionalidades Técnicas

### ✅ **Sistema de Perfis**
- Perfis únicos por usuário
- Níveis e pontos neurais
- Status premium
- Estatísticas detalhadas

### ✅ **Sistema de Pagamentos**
- Integração Cakto completa
- PIX, Cartão, Boleto
- Webhooks automáticos
- Transações seguras

### ✅ **Sistema de Jogos**
- 4 modos únicos
- Pontuação em tempo real
- Histórico de performance
- Rankings globais

### ✅ **Sistema Social**
- Amizades e convites
- Rankings sociais
- Perfis públicos
- Interações

## 🔒 Segurança

- **Row Level Security (RLS)** no Supabase
- **Autenticação** segura
- **Dados criptografados**
- **Webhooks** verificados

## 📈 Performance

- **Build otimizado** com Vite
- **Lazy loading** de componentes
- **Índices** otimizados no banco
- **CDN** do Vercel

## 🎯 Próximos Passos

- [ ] App mobile (React Native)
- [ ] Mais modos de jogo
- [ ] Sistema de torneios
- [ ] Integração com redes sociais

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique os logs do Supabase
2. Teste as funcionalidades básicas
3. Confirme as configurações

## 📄 Licença

Este projeto é proprietário. Todos os direitos reservados.

---

**🧠 NEURA X - Treine seu cérebro, alcance seu potencial!**
