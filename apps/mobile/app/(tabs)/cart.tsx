import { SafeAreaView } from 'react-native-safe-area-context'
import { H1, Paragraph, useTheme, YStack } from 'tamagui'

export default function CartScreen() {
	const theme = useTheme()
	return (
		<SafeAreaView
			edges={['top', 'left', 'right']}
			style={{ flex: 1, backgroundColor: theme.background.val }}
		>
			<YStack flex={1} gap='4' p='5' backgroundColor='background'>
				<H1>In the Cart</H1>
				<Paragraph color='color-10'>
					Items you are shopping for will appear here.
				</Paragraph>
			</YStack>
		</SafeAreaView>
	)
}
