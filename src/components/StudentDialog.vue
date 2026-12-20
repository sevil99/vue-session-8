<script setup>
import { reactive, watch } from 'vue'

const show = defineModel({ type: Boolean, default: false })

const props = defineProps({
  student: { type: Object, default: null },
  saving: { type: Boolean, default: false },
})

const emit = defineEmits(['save'])

const form = reactive({ name: '', grade: '' })

watch(show, (isOpen) => {
  if (!isOpen) return
  form.name = props.student?.name ?? ''
  form.grade = props.student?.grade ?? ''
})

const nameRules = [
  (val) => (val && val.trim().length >= 2) || 'Минимум 2 символа',
]

const gradeRules = [
  (val) => (val !== '' && val !== null) || 'Введите оценку',
  (val) => (Number(val) >= 0 && Number(val) <= 100) || 'Оценка от 0 до 100',
]

function onSubmit() {
  if (props.saving) return
  emit('save', {
    name: form.name.trim(),
    grade: Number(form.grade),
  })
}
</script>

<template>
  <q-dialog v-model="show" persistent>
    <q-card style="width: 340px; max-width: 100%">
      <q-card-section>
        <div class="text-h6">
          {{ student ? 'Редактирование' : 'Новый студент' }}
        </div>
      </q-card-section>

      <q-form novalidate @submit="onSubmit">
        <q-card-section class="q-gutter-md">
          <q-input
            v-model="form.name"
            label="Имя"
            outlined
            autofocus
            :rules="nameRules"
            :disable="saving"
          />
          <q-input
            v-model="form.grade"
            label="Оценка (0-100)"
            type="number"
            outlined
            :rules="gradeRules"
            :disable="saving"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Отмена" v-close-popup :disable="saving" />
          <q-btn
            color="primary"
            label="Сохранить"
            type="submit"
            :loading="saving"
            :disable="saving"
          />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>
