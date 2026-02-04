<script setup lang="ts">
	import { type Account } from '../types';
	import { reactive, ref, watch } from 'vue';
	import TextArea from '../../../shared/ui/TextArea.vue';
	import TextInput from '../../../shared/ui/TextInput.vue';
	import SelectInput from '../../../shared/ui/SelectInput.vue';
	import { useAccountsStore } from '../store/accounts.store';
	import { useAccountValidation } from '../composables/useAccountValidation';

	const props = defineProps<{ account: Account }>();

	const store = useAccountsStore();
	const { validateAccount, validateLogin, validatePassword } = useAccountValidation();

	const local = reactive<Account>({ ...props.account });

	watch(() => props.account, (a) => {
		Object.assign(local, a);
	});

	const tagsString = ref(local.tags.join(';'));
	watch(tagsString, (v) => {
		local.tags = v.split(';').map(s => s.trim()).filter(Boolean);
	});

	// field errors
	const fieldErrors = reactive<{ login?: string | null; password?: string | null }>({});

	const handleFieldValidation = async (field: 'login' | 'password', error: string | null) => {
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
</script>

<template>
  <div class="account-row">

    <div class="field">
      <label class="field__label">Tags</label>
      <TextArea v-model="tagsString" placeholder="tag1;tag2" :rows="1" />
    </div>

    <div class="field">
      <label class="field__label">Type</label>
      <SelectInput
        v-model="local.type"
        :options="[
          { label: 'LDAP', value: 'LDAP' },
          { label: 'Локальный', value: 'Local' }
        ]"
      />
    </div>

    <div class="field">
      <label class="field__label">Login</label>
      <TextInput
        v-model="local.login"
        :validate="validateLogin"
        @validation="(err) => handleFieldValidation('login', err)"
      />
    </div>

    <div class="field" v-if="local.type === 'Local'">
      <label class="field__label">Password</label>
      <TextInput
        v-model="local.password"
        type="password"
        :validate="(v: string) => validatePassword(v)"
        @validation="(err) => handleFieldValidation('password', err)"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.account-row {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
  flex-wrap: nowrap;
}

.account-row .field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 120px;
}

.account-row .id-field {
  min-width: 80px;
}

.field__label {
  font-size: 0.85rem;
  color: $foreground-dark;
}
</style>