<script setup>
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '../stores/students.js'

const store = useStudentsStore()
const { students, total, average, passedCount, failedCount, bestStudent, loading, loaded } =
  storeToRefs(store)
</script>

<template>
  <q-page padding>
    <h4 class="q-mt-none">Управление студентами</h4>
    <q-spinner v-if="loading" color="primary" size="40px" />
    <div v-else-if="!loaded">Данные ещё не загружены.</div>
    <div v-else>
      <q-card flat bordered class="q-mb-md">
        <q-card-section>
          <div>Всего студентов: {{ total }}</div>
          <div>Средний балл: {{ average }}</div>
          <div>Сдали: {{ passedCount }}</div>
          <div>Не сдали: {{ failedCount }}</div>
          <div>
            Лучший студент:
            <span v-if="bestStudent">{{ bestStudent.name }} ({{ bestStudent.grade }})</span>
            <span v-else>—</span>
          </div>
        </q-card-section>
      </q-card>

      <q-list bordered separator>
        <q-item
          v-for="student in students"
          :key="student.id"
          clickable
          v-ripple
          :to="{ name: 'student', params: { id: student.id } }"
        >
          <q-item-section>{{ student.name }}</q-item-section>
          <q-item-section side>{{ student.grade }}</q-item-section>
        </q-item>
      </q-list>
      <q-btn class="q-mt-md" color="primary" label="К таблице" :to="{ name: 'students' }" />
    </div>
  </q-page>
</template>
