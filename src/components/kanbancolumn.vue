<template>
  <div class="kanban-column" @drop="onDrop" @dragover.prevent @dragenter.prevent>
    <h2>{{ title }}</h2>
    <div class="tasks">
      <TaskCard v-for="task in tasks" :key="task.id" :task="task" />
    </div>
  </div>
</template>

<script>
import TaskCard from './taskcard.vue';

export default {
  components: { TaskCard },
  props: {
    title: {
      type: String,
      required: true
    },
    tasks: {
      type: Array,
      default: () => []
    },
    columnId: {
      type: String,
      required: true
    }
  },
  methods: {
    onDrop(event) {
      const taskId = event.dataTransfer.getData('text/plain');
      // Emite um evento para o componente pai (App.vue) com os dados necessários
      this.$emit('task-dropped', { taskId: parseInt(taskId), targetColumnId: this.columnId });
    }
  }
};
</script>

<style scoped>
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
</style>