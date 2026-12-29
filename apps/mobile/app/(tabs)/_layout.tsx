import { NativeTabs } from 'expo-router/native-tabs'

export default function TabLayout() {
	return (
		<NativeTabs>
			<NativeTabs.Trigger name='index'>
				<NativeTabs.Trigger.Label>List</NativeTabs.Trigger.Label>
				<NativeTabs.Trigger.Icon sf='list.bullet' md='list' />
			</NativeTabs.Trigger>

			<NativeTabs.Trigger name='cart'>
				<NativeTabs.Trigger.Label>Cart</NativeTabs.Trigger.Label>
				<NativeTabs.Trigger.Icon sf='cart.fill' md='shopping_cart' />
			</NativeTabs.Trigger>

			<NativeTabs.Trigger name='settings'>
				<NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
				<NativeTabs.Trigger.Icon sf='gearshape.fill' md='settings' />
			</NativeTabs.Trigger>
		</NativeTabs>
	)
}
