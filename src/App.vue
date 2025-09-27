<template>
  <div id="app">
    <header>
      <h1>Meu Kanban Pessoal</h1>
    </header>
    <main>
      <div class="kanban-board">
        <div class="kanban-column">
          <h2>A Fazer</h2>
          <div class="input-area">
            <input 
              v-model="newTask" 
              @keyup.enter="addTask" 
              placeholder="Adicionar nova tarefa..."
            />
            <button @click="addTask">+</button>
          </div>
          <div class="tasks">
            <div v-for="task in tasks.todo" :key="task.id" class="task-card">
              {{ task.title }}
            </div>
          </div>
        </div>

        <div class="kanban-column">
          <h2>Em Andamento</h2>
        </div>
        <div class="kanban-column">
          <h2>Concluído</h2>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  data() {
    return {
      newTask: '',
      // Agora, a lista de tarefas é um objeto mais completo
      tasks: {
        'todo': [
          { id: 1, title: 'Configurar o ambiente de desenvolvimento' },
          { id: 2, title: 'Criar estrutura base do Vue.js' }
        ],
        'in-progress': [],
        'done': []
      },
      nextTaskId: 3
    };
  },
  // O "watch" (observador) é uma ferramenta do Vue que reage a mudanças nos dados
  watch: {
    // Toda vez que o objeto 'tasks' for alterado, esta função será executada
    tasks: {
      handler(newTasks) {
        // localStorage só pode salvar texto, então convertemos nosso objeto para uma string JSON
        localStorage.setItem('kanban-tasks', JSON.stringify(newTasks));
      },
      deep: true // 'deep' é importante para observar mudanças dentro do objeto
    }
  },
  // "mounted" é um "gancho de ciclo de vida" do Vue. O código aqui dentro
  // roda uma única vez, assim que o componente é montado na tela.
  mounted() {
    // Tentamos carregar as tarefas salvas do localStorage
    const savedTasks = localStorage.getItem('kanban-tasks');
    if (savedTasks) {
      // Se encontramos tarefas salvas, convertemos a string de volta para um objeto
      this.tasks = JSON.parse(savedTasks);

      // Também precisamos atualizar o nextTaskId para evitar IDs duplicados
      const allTasks = [...this.tasks.todo, ...this.tasks.in-progress, ...this.tasks.done];
      if (allTasks.length > 0) {
        this.nextTaskId = Math.max(...allTasks.map(t => t.id)) + 1;
      }
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim() === '') return;

      // Modificamos para adicionar a tarefa na coluna 'todo' do nosso novo objeto
      this.tasks.todo.push({
        id: this.nextTaskId++,
        title: this.newTask
      });

      this.newTask = '';
    }
  }
};
</script>

<style>
/* Estilos globais */
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f4f7f9;
  margin: 0;
  padding: 20px;
  color: #333;
}

#app {
  display: flex;
  flex-direction: column;
}

header {
  text-align: center;
  margin-bottom: 20px;
}

header h1 {
  color: #2c3e50;
}

main {
  width: 100%;
}

.kanban-board {
  display: flex;
  justify-content: space-around;
  gap: 20px;
}

.kanban-column {
  background-color: #e9eef2;
  border-radius: 8px;
  padding: 15px;
  width: 300px;
  min-height: 400px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.kanban-column h2 {
  text-align: center;
  margin-top: 0;
}

.input-area {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.input-area input {
  flex-grow: 1;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
}

.input-area button {
  padding: 8px 12px;
  border-radius: 4px;
  border: none;
  background-color: #42b983;
  color: white;
  font-size: 1.2em;
  cursor: pointer;
}

.input-area button:hover {
  background-color: #369a6e;
}

.task-card {
  background-color: white;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 10px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}
</style>