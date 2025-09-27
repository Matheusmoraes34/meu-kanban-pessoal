# Projeto Kanban Pessoal com Vue.js

Este é um projeto de estudo desenvolvido para simular um ciclo de desenvolvimento de software completo, desde a concepção e planejamento até a implantação contínua (CI/CD) em produção. A aplicação é um quadro de tarefas no estilo Kanban, permitindo ao usuário criar, mover e deletar tarefas de forma visual e intuitiva.

---

## 🚀 Link para o Projeto Online (Live Demo)

A versão final do projeto está publicada e pode ser acessada através do seguinte link:

**[https://Matheusmoraes34.github.io/meu-kanban-pessoal/](https://Matheusmoraes34.github.io/meu-kanban-pessoal/)**

---

## ✨ Tecnologias Utilizadas

* **Vue.js 3:** Framework progressivo para a construção da interface reativa.
* **Vite:** Ferramenta de build moderna que proporciona um ambiente de desenvolvimento rápido.
* **JavaScript (ES6+):** Linguagem base para toda a lógica da aplicação.
* **CSS3:** Estilização pura para a criação de uma interface limpa e responsiva.
* **Git & GitHub:** Para versionamento de código e hospedagem do repositório.
* **GitHub Actions:** Para automação do processo de build e deploy (CI/CD).
* **HTML5 Drag and Drop API:** Para a funcionalidade de arrastar e soltar tarefas.
* **LocalStorage API:** Para persistência de dados no navegador.

---

## 📋 Funcionalidades

* **Criação de Tarefas:** Adição de novas tarefas na coluna "A Fazer".
* **Movimentação Drag and Drop:** Arraste e solte tarefas entre as colunas "A Fazer", "Em Andamento" e "Concluído".
* **Exclusão de Tarefas:** Remova tarefas do quadro com uma confirmação.
* **Persistência de Dados:** As tarefas permanecem salvas mesmo após recarregar a página ou fechar o navegador.

---

##  sprint-by-sprint-development>📦 Desenvolvimento Sprint a Sprint

O projeto foi construído de forma iterativa, seguindo uma metodologia ágil com quatro Sprints distintos.

### Sprint 1: Fundação e Funcionalidade Básica
* **Meta:** Criar a estrutura inicial do projeto e permitir a adição de tarefas.
* **Entregas:**
    * Configuração do ambiente de desenvolvimento com Vite e Vue.js.
    * Criação do esqueleto da interface com as três colunas.
    * Implementação da lógica para adicionar uma nova tarefa à coluna "A Fazer".

### Sprint 2: Persistência de Dados
* **Meta:** Garantir que as tarefas do usuário não fossem perdidas ao recarregar a página.
* **Entregas:**
    * Implementação do `localStorage` do navegador para salvar o estado das tarefas.
    * Uso do hook de ciclo de vida `mounted()` do Vue para carregar os dados salvos na inicialização.
    * Uso de `watch` para monitorar alterações na lista de tarefas e salvá-las automaticamente.

### Sprint 3: Refatoração e Movimentação de Tarefas
* **Meta:** Implementar a principal funcionalidade de um Kanban (mover tarefas) e melhorar a arquitetura do código.
* **Entregas:**
    * Refatoração do monolítico `App.vue` em componentes reutilizáveis (`KanbanColumn.vue` e `TaskCard.vue`).
    * Introdução dos conceitos de `props` (para passar dados do pai para o filho) e `$emit` (para comunicação do filho para o pai).
    * Implementação da funcionalidade de arrastar e soltar (Drag and Drop) para mover tarefas entre as colunas.

### Sprint 4: Finalização das Funcionalidades (CRUD)
* **Meta:** Completar o ciclo básico de gerenciamento de tarefas com a funcionalidade de exclusão.
* **Entregas:**
    * Adição de um botão de exclusão em cada `TaskCard`.
    * Implementação da lógica de exclusão, utilizando o fluxo de comunicação via `$emit`.
    * Adição de uma janela de confirmação para evitar exclusões acidentais.

---

## ⚙️ Como Executar o Projeto Localmente

Para rodar este projeto na sua máquina, siga os passos abaixo.

**Pré-requisitos:**
* [Git](https://git-scm.com/)
* [Node.js](https://nodejs.org/) (versão 18 ou superior)

```bash
# 1. Clone o repositório do GitHub
git clone [https://github.com/Matheusmoraes34/meu-kanban-pessoal.git](https://github.com/Matheusmoraes34/meu-kanban-pessoal.git)

# 2. Navegue até o diretório do projeto
cd meu-kanban-pessoal

# 3. Instale todas as dependências do projeto
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev