import { SafeAreaView } from 'react-native-safe-area-context'
import { H1, Paragraph, useTheme, YStack } from 'tamagui'

export default function MyAccountScreen() {
	const theme = useTheme()
	return (
		<SafeAreaView
			edges={['top', 'left', 'right']}
			style={{ flex: 1, backgroundColor: theme.background.val }}
		>
			<YStack flex={1} gap='4' backgroundColor='background' className='p-5 pt-12'>
				<Paragraph color='color-10' pt='3'>
					Your account settings will appear here.
				</Paragraph>
			</YStack>
		</SafeAreaView>
	)
}
