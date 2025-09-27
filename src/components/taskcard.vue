<template>
  <div class="task-card" draggable="true" @dragstart="onDragStart">
    <span>{{ task.title }}</span>
    <button @click="deleteTask" class="delete-btn">×</button>
  </div>
</template>

<script>
export default {
  props: {
    task: {
      type: Object,
      required: true
    }
  },
  methods: {
    onDragStart(event) {
      event.dataTransfer.setData('text/plain', this.task.id);
      event.dataTransfer.dropEffect = 'move';
    },
    deleteTask() {
      // Emite um evento para o componente pai (KanbanColumn)
      // informando qual tarefa deve ser deletada.
      this.$emit('delete-task', this.task.id);
    }
  }
};
</script>

<style scoped>
.task-card {
  background-color: white;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 10px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  cursor: grab;
  /* Nova adição para alinhar o texto e o botão */
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.task-card:active {
  cursor: grabbing;
}

/* Estilo para o nosso novo botão de deletar */
.delete-btn {
  border: none;
  background: transparent;
  color: #aaa;
  font-size: 1.2em;
  font-weight: bold;
  cursor: pointer;
  padding: 0 5px;
  display: none; /* Começa escondido */
}

.task-card:hover .delete-btn {
  display: block; /* Aparece quando o mouse está sobre o card */
}

.delete-btn:hover {
  color: #333;
}
</style>