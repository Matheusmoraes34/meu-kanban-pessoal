<template>
  <div id="app">
    <header>
      <h1>Meu Kanban Pessoal</h1>
    </header>
    <main>
      <div class="input-area">
        <input 
          v-model="newTask" 
          @keyup.enter="addTask" 
          placeholder="Adicionar nova tarefa..."
        />
        <button @click="addTask">+</button>
      </div>
      <div class="kanban-board">
        <KanbanColumn 
          title="A Fazer" 
          column-id="todo"
          :tasks="tasks.todo"
          @task-dropped="moveTask"
          @delete-task="deleteTask"
        />
        <KanbanColumn 
          title="Em Andamento" 
          column-id="in-progress"
          :tasks="tasks['in-progress']"
          @task-dropped="moveTask"
          @delete-task="deleteTask"
        />
        <KanbanColumn 
          title="Concluído" 
          column-id="done"
          :tasks="tasks.done"
          @task-dropped="moveTask"
          @delete-task="deleteTask"
        />
      </div>
    </main>
  </div>
</template>

<script>
import KanbanColumn from './components/kanbancolumn.vue';

export default {
  components: { KanbanColumn },
  data() {
    return {
      newTask: '',
      tasks: {
        'todo': [],
        'in-progress': [],
        'done': []
      },
      nextTaskId: 1
    };
  },
  watch: {
    tasks: {
      handler(newTasks) {
        localStorage.setItem('kanban-tasks', JSON.stringify(newTasks));
      },
      deep: true
    }
  },
  mounted() {
    const savedTasks = localStorage.getItem('kanban-tasks');
    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
      const allTasks = [...this.tasks.todo, ...this.tasks['in-progress'], ...this.tasks.done];
      if (allTasks.length > 0) {
        this.nextTaskId = Math.max(...allTasks.map(t => t.id)) + 1;
      }
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim() === '') return;
      this.tasks.todo.push({
        id: this.nextTaskId++,
        title: this.newTask
      });
      this.newTask = '';
    },
    moveTask({ taskId, targetColumnId }) {
      let taskToMove = null;
      for (const columnId in this.tasks) {
        const taskIndex = this.tasks[columnId].findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
          taskToMove = this.tasks[columnId].splice(taskIndex, 1)[0];
          break;
        }
      }
      if (taskToMove) {
        this.tasks[targetColumnId].push(taskToMove);
      }
    },
    deleteTask(taskIdToDelete) {
      if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
        for (const columnId in this.tasks) {
          this.tasks[columnId] = this.tasks[columnId].filter(task => task.id !== taskIdToDelete);
        }
      }
    }
  }
};
</script>

<style>
/* ESTA SEÇÃO PROVAVELMENTE ESTAVA FALTANDO */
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

.input-area {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
  max-width: 300px;
  margin-left: auto;
  margin-right: auto;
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

.kanban-board {
  display: flex;
  justify-content: space-around;
  gap: 20px;
}

/* ... (todos os seus estilos anteriores terminam aqui) ... */

/* Estilos para telas menores (tablets e celulares) */
@media (max-width: 768px) {
  .kanban-board {
    /* Muda a direção do flexbox de linha para coluna */
    flex-direction: column;
    /* Alinha as colunas no centro verticalmente */
    align-items: center;
  }

  .kanban-column {
    /* Faz a coluna ocupar quase toda a largura da tela */
    width: 90%;
  }

  .input-area {
    /* Garante que a área de input não ultrapasse a tela */
    max-width: 90%;
  }
}
</style>