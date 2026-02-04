<script setup lang="ts">
	import AccountRow from '../features/accounts/components/AccountRow.vue';
	import Button from '../shared/ui/Button.vue';
	import { useAccountsStore } from '../features/accounts/store/accounts.store';
	const accountsStore = useAccountsStore();
</script>

<template>

  	<div>
		<div class="title">
			<h1>
				Учетные записи 
			</h1>
			<Button 
				:variation="'primary'" 
				:size="'medium'" 
				type="button"
				@click="() => accountsStore.addEmptyAccount()"
			>
				Добавить
			</Button>
		</div>
		
		<div class="accounts-grid">

			<div class="account-list">
			<AccountRow
	    		v-for="account in accountsStore.accounts" :key="account.id"
	      		:account="account"
	    	/>
			</div>
		</div>
  	</div>

</template>

<style lang="scss" scoped>
  	.title {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.account-headers {
		display: grid;
		grid-template-columns: minmax(100px, auto) repeat(3, 1fr) auto;
		gap: 1rem;
		align-items: center;
		margin-top: 1rem;
		font-weight: 600;
		color: $foreground-dark;
	}

	.account-headers > div {
		padding: 0.25rem 0;
	}

	.account-list {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin-top: 0.5rem;
	}
</style>