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
		
		<AccountRow
    		v-for="account in accountsStore.accounts" :key="account.id"
      		:account="account"
    	/>
  	</div>

</template>

<style lang="scss" scoped>
  	.title {
		display: flex;
		align-items: center;
		gap: 1rem;
	}
</style>