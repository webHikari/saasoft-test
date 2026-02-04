<script setup lang="ts">
	import { type Account } from '../types';
	import { reactive, ref, watch } from 'vue';
	import TextArea from '../../../shared/ui/TextArea.vue';
	import TextInput from '../../../shared/ui/TextInput.vue';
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
    <h3>{{ local.id }}</h3>

    <label>Tags</label>
    <TextArea
      v-model="tagsString"
      placeholder="tag1;tag2"
    />

    <label>Type</label>
    <select v-model="local.type">
      <option value="LDAP">LDAP</option>
      <option value="Local">Локальный</option>
    </select>

    <label>Login</label>
    <TextInput
      v-model="local.login"
      :validate="validateLogin"
      @validation="(err) => handleFieldValidation('login', err)"
    />

    <div v-if="local.type === 'Local'">
      <label>Password</label>
      <TextInput
        v-model="local.password"
        type="password"
        :validate="(v: string) => validatePassword(v)"
        @validation="(err) => handleFieldValidation('password', err)"
      />
    </div>

    <p>{{ JSON.stringify(local) }}</p>
  </div>
</template>