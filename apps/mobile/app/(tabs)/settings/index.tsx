import { SafeAreaView } from 'react-native-safe-area-context'
import { H1, Paragraph, useTheme, YStack } from 'tamagui'
import { Link } from 'expo-router'

export default function SettingsScreen() {
	const theme = useTheme()

	return (
		<SafeAreaView
			className='flex-1'
			edges={['top', 'left', 'right']}
			style={{ backgroundColor: theme.background.val }}
		>
			<YStack className='flex-1' gap='4' p='5' backgroundColor='background'>
				<H1>Settings</H1>
				<Paragraph color='color-10'>Manage your app preferences here.</Paragraph>
				<Link href='/settings/my-account' className='text-xl'>
					My Account
				</Link>
			</YStack>
		</SafeAreaView>
	)
}
