# 🎓 Plataforma Web para Inclusão Digital de Idosos: Ferramentas Interativas de Aprendizagem Tecnológica no Centro de Convivência da Terceira Idade

**Atividade Extensionista II: Tecnologia Aplicada à Inclusão Digital**

## 📋 Sobre o Projeto

Esta plataforma web foi desenvolvida para promover a **inclusão digital de idosos** do Centro de Convivência da Terceira Idade (CCTI) em Sumaré, SP.

### 🎯 Objetivos Principais

1. **Desenvolver plataforma web responsiva** (HTML5, CSS3, JavaScript vanilla) como repositório central de tutoriais e guias de inclusão digital adaptados às necessidades específicas de idosos.

2. **Implementar sistema de rastreamento de progresso** (localStorage) para que cada participante possa acompanhar sua evolução de aprendizado com interface intuitiva e visual clara de conclusão de tutoriais.

3. **Aplicar presencialmente** no CCTI de Sumaré/SP através de oficinas com público-alvo (idosos), coletando evidências (fotos, listas de presença, depoimentos) que comprovem efetividade e redução do isolamento social.

4. **Validar critérios de acessibilidade** (WCAG 2.1 Nível AA) e usabilidade para usuários com possíveis limitações visuais, motoras ou cognitivas.

### 🌍 ODS Selecionados

- 04. Educação de qualidade
- 10. Redução das desigualdades  
- 11. Cidades e comunidades sustentáveis

---

## 💻 Stack Tecnológico

**Abordagem: Site Estático + Dados em JSON** (Fácil de manter e usar)

```
Frontend:
  ├── HTML5 (Semântico e acessível)
  ├── CSS3 (Responsivo e WCAG 2.1 AA)
  └── JavaScript Vanilla (Sem frameworks)

Dados:
  └── JSON (Estrutura simples)

Armazenamento:
  └── localStorage (Rastreamento local de progresso)
```

---

## 📁 Estrutura do Projeto

```
plataforma-inclusao/
│
├── index.html                 # Página principal
├── README.md                  # Este arquivo
│
├── assets/
│   ├── css/
│   │   └── estilo.css        # Estilos (acessibilidade + responsividade)
│   └── js/
│       └── app.js            # Lógica principal
│
├── data/
│   └── tutoriais.json        # Dados de tutoriais (futuramente)
│
└── paginas/                   # Páginas adicionais (futuramente)
    ├── tutorial-1.html
    ├── tutorial-2.html
    └── ...
```

---

## 🚀 Como Usar

### 1️⃣ Abrir a Plataforma

1. **Windows:** Clique com botão direito em `index.html` → Abrir com → Navegador
2. **Mac/Linux:** Arraste `index.html` para o navegador
3. **Online:** Faça upload para hospedagem (GitHub Pages, Vercel, Netlify)

### 2️⃣ Navegar na Plataforma

- **Menu Superior:** Navegue entre seções
- **Tutoriais:** Clique nos cartões para abrir
- **Filtros:** Separe por nível (Básico, Intermediário, Avançado)
- **Progresso:** Veja quantos tutoriais completou

### 3️⃣ Marcar Tutoriais como Completo

- Abra um tutorial
- Clique em "Marcar como Completo"
- Seu progresso será salvo automaticamente

---

## ♿ Acessibilidade (WCAG 2.1 AA)

A plataforma foi desenvolvida seguindo normas de acessibilidade:

- ✅ **Alto contraste** nas cores (melhor legibilidade para idosos)
- ✅ **Tipografia grande** e clara (fonte sem serifa, 16px mínimo)
- ✅ **Navegação por teclado** completa
- ✅ **Labels em formulários** estruturados
- ✅ **Redução de movimento** (respeita preferências do sistema)
- ✅ **Foco visível** em botões e links
- ✅ **Estrutura semântica** do HTML5

---

## 📱 Responsividade

A plataforma funciona em:

- 💻 Computadores (Desktop)
- 📱 Tablets
- 📞 Smartphones (em telas pequenas)

---

## 🔧 Personalização

### Adicionar Novos Tutoriais

Edite `assets/js/app.js` e adicione novo objeto no array `tutoriais`:

```javascript
{
    id: 7,
    titulo: 'Seu Tutorial',
    nivel: 'basico',  // 'basico', 'intermediario', 'avancado'
    descricao: 'Descrição breve',
    duracao: '15 min',
    conteudo: `
        <h4>Seu Conteúdo</h4>
        <p>Texto explicativo...</p>
    `
}
```

### Alterar Cores

Edite as variáveis CSS em `assets/css/estilo.css`:

```css
:root {
    --cor-primaria: #1a5f7a;      /* Azul principal */
    --cor-secundaria: #d4af37;    /* Dourado */
    --cor-sucesso: #28a745;       /* Verde */
}
```

### Aumentar Tamanho da Fonte

Modifique em `assets/css/estilo.css`:

```css
:root {
    --tamanho-base: 16px;  /* Aumente para 18px, 20px, etc. */
}
```

---

## 📊 Rastreamento de Progresso

O progresso é salvo **localmente** no navegador usando `localStorage`:

```javascript
// Tutoriais completos ficam salvos
localStorage.getItem('tutoriaisCompletos')
```

**Nota:** Se o usuário limpar o histórico do navegador, o progresso será perdido.

### Exportar Dados (Futuro)

Para futuras oficinas, você poderá:
1. Adicionar um botão "Exportar Progresso"
2. Gerar PDF com relatório

---

## 🔄 Próximas Etapas (Fase 2)

Se quiser adicionar monitoramento mais robusto:

1. **Backend Node.js + SQLite** para armazenar dados
2. **Dashboard de administrador** para ver progresso de vários usuários
3. **Sistema de login** para múltiplos usuários
4. **Certificados** ao completar módulos
5. **Relatórios em PDF** para imprimir

---

## 🐛 Troubleshooting

### Tutoriais não aparecem
- ✅ Verifique se `app.js` está em `assets/js/`
- ✅ Abra o navegador em modo privado (sem cache)

### Progresso não salva
- ✅ Verifique se localStorage está habilitado
- ✅ Em navegadores privados, localStorage pode estar desabilitado

### Formulário não funciona
- ⚠️ Em versão estática, o email é apenas simulado
- 💡 Futuramente, adicione integração com serviço de email

---

## 📞 Contato & Suporte

**Centro de Convivência da Terceira Idade - CCTI**
- Localização: Sumaré, SP
- Objetivo: Promover inclusão digital e reduzir isolamento social

---

## 📄 Licença

Este projeto foi desenvolvido como **atividade extensionista** e pode ser utilizado livremente para fins educacionais.

---

## ✨ Créditos

Desenvolvido para a **Atividade Extensionista II** com foco em:
- **Acessibilidade** para idosos
- **Simplicidade** de uso
- **Facilidade** de manutenção

---

**Versão:** 1.0  
**Data:** Junho 2026 
**Status:** ✅ Plataforma Base Completa
