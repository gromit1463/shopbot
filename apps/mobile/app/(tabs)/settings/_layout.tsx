import { Stack } from 'expo-router'

export default function SettingsLayout() {
	return (
		<Stack>
			<Stack.Screen name='index' options={{ headerShown: false, title: 'Settings' }} />
			<Stack.Screen
				name='my-account'
				options={{ title: 'My Account', headerBackTitle: 'Settings' }}
			/>
		</Stack>
	)
}
