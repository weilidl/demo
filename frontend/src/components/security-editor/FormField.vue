<script setup>
const props = defineProps({
  field: { type: Object, required: true },
  modelValue: { type: [String, Boolean, Number], default: '' },
  disabled: { type: Boolean, default: false },
  changed: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue', 'action'])

function activateButton() {
  emit('action', props.field.action)
}
</script>

<template>
  <button
    v-if="field.type === 'button'"
    class="editor-button-field"
    type="button"
    :disabled="disabled"
    @click="activateButton"
  >{{ field.labelJa }}</button>

  <label v-else class="editor-field" :class="{ 'is-checkbox': field.type === 'checkbox' }">
    <span class="editor-field-label">{{ field.labelJa }}</span>

    <textarea
      v-if="field.type === 'textarea'"
      :value="modelValue"
      :rows="field.rows || 2"
      :placeholder="field.placeholderJa"
      :disabled="disabled"
      :class="{ 'is-changed': changed }"
      @input="$emit('update:modelValue', $event.target.value)"
    />

    <select
      v-else-if="field.type === 'select'"
      :value="modelValue"
      :disabled="disabled"
      :class="{ 'is-changed': changed }"
      @change="$emit('update:modelValue', $event.target.value)"
    >
      <option value="">-- {{ field.labelJa }}を選択 --</option>
      <option v-for="option in field.options || []" :key="`${option.value}-${option.labelJa}`" :value="option.value">
        {{ option.labelJa }}
      </option>
    </select>

    <span v-else-if="field.type === 'checkbox'" class="checkbox-control">
      <input
        type="checkbox"
        :checked="Boolean(modelValue)"
        :disabled="disabled"
        :class="{ 'is-changed': changed }"
        @change="$emit('update:modelValue', $event.target.checked)"
      />
      <span>{{ field.labelJa }}</span>
    </span>

    <input
      v-else
      :type="field.type === 'date' ? 'date' : 'text'"
      :value="modelValue"
      :placeholder="field.placeholderJa"
      :disabled="disabled"
      :class="{ 'is-changed': changed }"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </label>
</template>

<style scoped>
.editor-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; color: #26364a; font-size: 13px; font-weight: 600; }
.editor-field > input, .editor-field > select, .editor-field > textarea { width: 100%; min-height: 39px; padding: 8px 10px; border: 1px solid #cfd7e1; border-radius: 6px; outline: none; color: #17243a; background: #fff; font: inherit; font-weight: 400; transition: border-color .15s, box-shadow .15s; }
.editor-field > textarea { min-height: 64px; resize: vertical; line-height: 1.5; }
.editor-field > input:focus, .editor-field > select:focus, .editor-field > textarea:focus { border-color: #31708a; box-shadow: 0 0 0 3px rgba(49,112,138,.13); }
.editor-field > input:disabled, .editor-field > select:disabled, .editor-field > textarea:disabled { color: #8b96a5; background: #f0f2f5; cursor: not-allowed; }
.editor-field .is-changed { border-color: #d94f4f !important; background-color: #fff0ee !important; }
.editor-button-field { align-self: flex-start; min-height: 39px; padding: 8px 14px; border: 1px solid #cbd5df; border-radius: 6px; color: #34485c; background: #fff; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }
.editor-button-field:hover:not(:disabled) { border-color: #31708a; color: #20576d; background: #f0f7fa; }
.editor-button-field:disabled { color: #8b96a5; background: #f0f2f5; cursor: not-allowed; }
.checkbox-control { display: inline-flex; min-height: 39px; align-items: center; gap: 9px; color: #36465a; font-size: 13px; font-weight: 400; }
.checkbox-control input { width: 18px; height: 18px; accent-color: #286c87; }
.editor-field.is-checkbox .editor-field-label { margin-bottom: -3px; }
</style>
