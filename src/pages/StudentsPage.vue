<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'
import { PASS_GRADE } from '../constants.js'
import StudentDialog from '../components/StudentDialog.vue'
import { useStudentsStore } from '../stores/students.js'

const $q = useQuasar()
const store = useStudentsStore()
const { students, average, loading, saving, busy, loaded } = storeToRefs(store)

const columns = [
  { name: 'name', label: 'Имя', field: 'name', align: 'left', sortable: true },
  { name: 'grade', label: 'Оценка', field: 'grade', align: 'center', sortable: true },
  {
    name: 'status',
    label: 'Статус',
    field: (row) => (row.grade >= PASS_GRADE ? 'Сдал' : 'Не сдал'),
    align: 'center',
  },
  { name: 'actions', label: 'Действия', field: 'actions', align: 'right' },
]

const filter = ref('')
const selected = ref([])
const pagination = ref({
  sortBy: 'name',
  descending: false,
  page: 1,
  rowsPerPage: 5,
})

const dialogOpen = ref(false)
const editing = ref(null)

function openAdd() {
  editing.value = null
  dialogOpen.value = true
}

function openEdit(row) {
  editing.value = row
  dialogOpen.value = true
}

async function onSave(data) {
  const ok = editing.value
    ? await store.updateStudent(editing.value.id, data)
    : await store.addStudent(data)
  if (!ok) {
    $q.notify({ type: 'negative', message: store.error || 'Повторите позже' })
    return
  }
  selected.value = []
  dialogOpen.value = false
  $q.notify({
    type: 'positive',
    message: editing.value ? 'Данные сохранены' : `Студент ${data.name} добавлен`,
  })
}

function refreshStudents() {
  selected.value = []
  store.loadStudents()
}

function confirmDelete(row) {
  confirmIds([row.id], `Удалить студента ${row.name}?`, 'Студент удалён')
}

function confirmDeleteSelected() {
  const ids = selected.value.map((student) => student.id)
  confirmIds(ids, `Удалить выбранных студентов (${ids.length})?`, `Удалено: ${ids.length}`)
}

function confirmIds(ids, message, successMessage) {
  $q.dialog({
    title: 'Удаление',
    message,
    cancel: 'Отмена',
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true,
  }).onOk(async () => {
    const ok = await store.removeStudents(ids)
    selected.value = []
    $q.notify({
      type: ok ? 'info' : 'negative',
      message: ok ? successMessage : store.error || 'Повторите позже',
    })
  })
}
</script>

<template>
  <q-page padding>
    <div class="row items-center q-mb-md">
      <h1 class="text-h5 q-my-none">Студенты</h1>
      <q-space />
      <q-badge v-if="loaded" color="primary" class="q-pa-sm">
        Средний балл: {{ average }}
      </q-badge>
    </div>

    <q-table
      title="Список студентов"
      :rows="students"
      :columns="columns"
      row-key="id"
      :filter="filter"
      v-model:pagination="pagination"
      :rows-per-page-options="[5, 10, 20]"
      selection="multiple"
      v-model:selected="selected"
      :loading="loading"
      :no-data-label="loaded ? 'Студентов нет' : 'Данные не загружены'"
      flat
      bordered
    >
      <template #top-right>
        <div class="row items-center q-gutter-sm">
          <q-btn
            flat
            icon="refresh"
            aria-label="Обновить"
            :disable="busy"
            @click="refreshStudents"
          />
          <q-btn
            v-if="selected.length"
            color="negative"
            flat
            icon="delete"
            :label="`Удалить (${selected.length})`"
            :disable="busy || !loaded"
            @click="confirmDeleteSelected"
          />
          <q-input
            v-model="filter"
            dense
            outlined
            debounce="300"
            placeholder="Поиск"
            aria-label="Поиск студентов"
          >
            <template #append>
              <q-icon name="search" />
            </template>
          </q-input>
          <q-btn
            color="primary"
            icon="add"
            label="Добавить"
            :disable="busy || !loaded"
            @click="openAdd"
          />
        </div>
      </template>

      <template #body-cell-grade="props">
        <q-td :props="props">
          <q-badge
            :color="props.row.grade >= PASS_GRADE ? 'positive' : 'negative'"
            :label="props.row.grade"
          />
        </q-td>
      </template>

      <template #body-cell-actions="props">
        <q-td :props="props">
          <q-btn
            flat round dense icon="visibility"
            aria-label="Подробнее"
            :to="{ name: 'student', params: { id: props.row.id } }"
          />
          <q-btn
            flat round dense color="primary" icon="edit"
            aria-label="Редактировать студента"
            :disable="busy || !loaded"
            @click="openEdit(props.row)"
          />
          <q-btn
            flat round dense color="negative" icon="delete"
            aria-label="Удалить студента"
            :disable="busy || !loaded"
            @click="confirmDelete(props.row)"
          />
        </q-td>
      </template>
    </q-table>

    <StudentDialog v-model="dialogOpen" :student="editing" :saving="saving" @save="onSave" />
  </q-page>
</template>
