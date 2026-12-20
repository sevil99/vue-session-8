<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useStudentsStore } from '../stores/students.js'
import { PASS_GRADE } from '../constants.js'

const route = useRoute()
const store = useStudentsStore()

const studentId = computed(() => Number(route.params.id))
const student = computed(() =>
  store.students.find((s) => s.id === studentId.value) || null,
)
</script>

<template>
  <q-page padding>
    <q-btn
      flat
      icon="arrow_back"
      label="Назад к списку"
      :to="{ name: 'students' }"
      class="q-mb-md"
    />

    <q-spinner v-if="store.loading" color="primary" size="40px" />
    <div v-else-if="!store.loaded">Данные ещё не загружены.</div>
    <q-card v-else-if="student" flat bordered>
      <q-card-section>
        <div class="text-h5">{{ student.name }}</div>
        <p>ID: {{ student.id }}</p>
        <p>Оценка: {{ student.grade }}</p>
        <q-badge :color="student.grade >= PASS_GRADE ? 'positive' : 'negative'">
          {{ student.grade >= PASS_GRADE ? 'Сдал' : 'Не сдал' }}
        </q-badge>
      </q-card-section>
      <q-card-actions>
        <q-btn
          color="primary"
          label="Повысить оценку на 5"
          :loading="store.saving"
          :disable="store.busy || student.grade >= 100"
          @click="store.increaseGrade(studentId)"
        />
      </q-card-actions>
    </q-card>

    <q-banner v-else class="bg-negative text-white">
      Студент с ID {{ route.params.id }} не найден.
    </q-banner>
  </q-page>
</template>
