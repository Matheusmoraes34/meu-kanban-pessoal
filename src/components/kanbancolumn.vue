<template>
  <div class="kanban-column" @drop="onDrop" @dragover.prevent @dragenter.prevent>
    <h2>{{ title }}</h2>
    <div class="tasks">
      <TaskCard 
        v-for="task in tasks" 
        :key="task.id" 
        :task="task"
        @delete-task="emitDeleteTask" 
      />
    </div>
  </div>
</template>

<script>
import TaskCard from './taskcard.vue';

export default {
  components: { TaskCard },
  props: {
    title: { type: String, required: true },
    tasks: { type: Array, default: () => [] },
    columnId: { type: String, required: true }
  },
  methods: {
    onDrop(event) {
      const taskId = event.dataTransfer.getData('text/plain');
      this.$emit('task-dropped', { taskId: parseInt(taskId), targetColumnId: this.columnId });
    },
    // Este método recebe o evento do TaskCard e o passa para cima
    emitDeleteTask(taskId) {
      this.$emit('delete-task', taskId);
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