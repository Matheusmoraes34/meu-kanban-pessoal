<template>
  <div class="task-card" draggable="true" @dragstart="onDragStart">
    {{ task.title }}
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
      // Passa o ID da tarefa para o evento de arrastar
      event.dataTransfer.setData('text/plain', this.task.id);
      event.dataTransfer.dropEffect = 'move';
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
}
.task-card:active {
  cursor: grabbing;
}
</style>