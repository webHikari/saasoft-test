<script setup lang="ts">
	import { type Account } from '../types';
	import { reactive, ref, watch, onMounted } from 'vue';
	import TextArea from '../../../shared/ui/TextArea.vue';
	import TextInput from '../../../shared/ui/TextInput.vue';
	import SelectInput from '../../../shared/ui/SelectInput.vue';
	import { Trash } from 'lucide-vue-next';
	import { useAccountsStore } from '../store/accounts.store';
	import { useAccountValidation } from '../composables/useAccountValidation';

	const props = defineProps<{ account: Account; showLabels?: boolean }>();

	const store = useAccountsStore();
	const { validateAccount, validateLogin, validatePassword, validateTags } = useAccountValidation();

	const local = reactive<Account>({ ...props.account });

	watch(() => props.account, (a) => {
		Object.assign(local, a);
	});

	const tagsString = ref(local.tags.join(';'));
	watch(tagsString, (v) => {
		local.tags = v.split(';').map(s => s.trim()).filter(Boolean);
	});

	// field errors
	const fieldErrors = reactive<{ login?: string | null; password?: string | null; tags?: string | null }>({});

	const handleFieldValidation = async (field: 'login' | 'password' | 'tags', error: string | null) => {
		fieldErrors[field] = error;
		// final validation
		const finalErr = validateAccount({
			id: local.id,
			type: local.type,
			login: local.login,
			password: local.password,
			tags: local.tags,
		});
		if (!finalErr) {
			store.updateAccount({ ...local });
		}
	};
  const rootRef = ref<HTMLElement | null>(null);
  const showLabels = ref<boolean>(!!props.showLabels);

  onMounted(() => {
    if (props.showLabels === undefined && rootRef.value) {
      const parent = rootRef.value.parentElement;
      if (!parent) return;
      // find first .account-row child in parent
      const firstRow = parent.querySelector('.account-row');
      showLabels.value = firstRow === rootRef.value;
    }
  });

  const handleRemove = () => {
    if (typeof local.id === 'number') {
      store.removeAccount(local.id);
    }
  };
</script>

<template>
  <div ref="rootRef" class="account-row" :class="{ 'no-password': local.type !== 'Local', 'show-labels': showLabels }">

    <div class="field tags-field">
      <label class="field__label">Tags</label>
      <TextArea
        v-model="tagsString"
        placeholder="tag1;tag2"
        :rows="1"
        :validate="validateTags"
        @validation="(err) => handleFieldValidation('tags', err)"
      />
    </div>

    <div class="field type-field">
      <label class="field__label">Type</label>
      <SelectInput
        v-model="local.type"
        :options="[
          { label: 'LDAP', value: 'LDAP' },
          { label: 'Локальный', value: 'Local' }
        ]"
      />
    </div>

    <div class="field login-field">
      <label class="field__label">Login</label>
      <TextInput
        v-model="local.login"
        :validate="validateLogin"
        @validation="(err) => handleFieldValidation('login', err)"
      />
    </div>

    <div class="field password-field" v-if="local.type === 'Local'">
      <label class="field__label">Password</label>
      <TextInput
        v-model="local.password"
        type="password"
        :validate="(v: string) => validatePassword(v)"
        @validation="(err) => handleFieldValidation('password', err)"
      />
    </div>
    <div class="field delete-field">
      <button type="button" class="delete-button" @click="handleRemove" aria-label="Удалить аккаунт">
        <component :is="Trash" :size="16" />
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.account-row {
  --field-control-height: 2.5rem;
  display: grid;
  align-items: stretch;
  gap: 1rem;
  grid-template-columns: minmax(100px, auto) repeat(3, 1fr) auto;
  width: 100%;
  align-content: start;
}

.account-row .field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
  justify-content: center; /* vertically center label+control inside stretched cell */
  height: 100%;
  position: relative;
  overflow: visible;
}

/* hide labels by default, only show for the first (decorative) field */
.field__label {
  display: none;
  font-size: 0.85rem;
  color: $foreground-dark;
}
.account-row:first-child .field__label {
  display: block;
  position: absolute;
  top: -20px; left: 0;
}

/* grid areas: tags | type | login | password | delete
   when password is absent, make login span two columns */
.account-row.no-password .login-field {
  grid-column: 3 / span 2;
}

/* make inner controls fill their field containers */
.field .text-input__control,
.field .text-area__control,
.field .select-input {
  width: 100%;
  height: var(--field-control-height);
  box-sizing: border-box;
}

.delete-field {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 3rem;
}

.delete-button {
  background: transparent;
  border: none;
  padding: 0.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: $danger-500;
  border-radius: 4px;
}

.delete-button:hover {
  background: rgba($danger-500, 0.08);
}

.field .text-area__control {
  resize: none;
}
</style>