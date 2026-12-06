<script setup>
import { ref } from 'vue'
import FormField from './FormField.vue'

const props = defineProps({
  tabs: { type: Array, default: () => [] },
  commonSections: { type: Array, default: () => [] },
  originalData: { type: Object, required: true },
})
const emit = defineEmits(['reset', 'action', 'field-change'])
const formData = defineModel({ type: Object, required: true })
const activeTab = ref(0)

function updateField(fieldId, value) {
  const previousValue = formData.value[fieldId]
  formData.value[fieldId] = value
  emit('field-change', { fieldId, value, previousValue })
}

function changed(fieldId) {
  return String(formData.value[fieldId] ?? '') !== String(props.originalData[fieldId] ?? '')
}

function disabled(field) {
  if (!field.disabledWhen) return false
  return formData.value[field.disabledWhen.fieldId] === field.disabledWhen.equals
}
</script>

<template>
  <div class="dynamic-form">
    <section v-for="section in commonSections" :key="section.id" class="form-section common-section">
      <h3>{{ section.labelJa }}</h3>
      <div class="field-grid">
        <FormField
          v-for="field in section.fields"
          :key="field.id"
          :field="field"
          :model-value="formData[field.id]"
          :disabled="disabled(field)"
          :changed="changed(field.id)"
          @update:model-value="updateField(field.id, $event)"
          @action="emit('action', $event)"
        />
      </div>
    </section>

    <nav class="editor-tabs" aria-label="入力タブ">
      <button
        v-for="(tab, index) in tabs"
        :key="tab.id"
        type="button"
        :class="{ active: activeTab === index }"
        @click="activeTab = index"
      >{{ tab.labelJa }}</button>
      <button class="tab-reset-button" type="button" @click="emit('reset')">リセット</button>
    </nav>

    <div v-for="(tab, index) in tabs" v-show="activeTab === index" :key="tab.id" class="tab-pane">
      <section v-for="section in tab.sections" :key="section.id" class="form-section">
        <h3>{{ section.labelJa }}</h3>
        <div class="field-grid">
          <FormField
            v-for="field in section.fields"
            :key="field.id"
            :field="field"
            :model-value="formData[field.id]"
            :disabled="disabled(field)"
            :changed="changed(field.id)"
            @update:model-value="updateField(field.id, $event)"
            @action="emit('action', $event)"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.dynamic-form { min-width: 0; }
.editor-tabs { position: sticky; top: 0; z-index: 2; display: flex; flex-wrap: wrap; align-items: flex-end; gap: 5px; overflow: visible; padding: 8px 0 0; border-bottom: 1px solid #d8e0e9; background: #fff; }
.editor-tabs > button:not(.tab-reset-button) { flex: 0 0 auto; padding: 11px 16px; border: 1px solid #d8e0e9; border-bottom: 0; border-radius: 7px 7px 0 0; color: #68788c; background: #f2f5f8; font-size: 13px; font-weight: 700; }
.editor-tabs > button:not(.tab-reset-button).active { position: relative; bottom: -1px; border-color: #2c7089; color: #20576d; background: #fff; }
.editor-tabs .tab-reset-button { flex: 0 0 auto; min-height: 31px; margin: 0 0 5px auto; padding: 0 12px; border: 1px solid #cbd5df; border-radius: 5px; color: #34485c; background: #fff; font-size: 11px; font-weight: 600; }
.tab-pane { padding-top: 14px; }
.form-section { margin-bottom: 14px; border: 1px solid #dce3eb; border-radius: 8px; background: #fff; overflow: hidden; }
.form-section h3 { margin: 0; padding: 11px 14px; border-bottom: 1px solid #dce3eb; color: #25435e; background: #f0f5f8; font-size: 14px; }
.common-section h3 { border-bottom-color: #f0d7b8; color: #744c24; background: #fff1df; }
.field-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; padding: 14px; }
.common-section { margin-top: 14px; }
@media (max-width: 720px) { .field-grid { grid-template-columns: 1fr; } }
</style>
