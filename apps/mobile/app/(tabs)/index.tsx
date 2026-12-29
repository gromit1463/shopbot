import { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { H1, XStack, useTheme, YStack } from 'tamagui'
import FilterSelect from '../../src/components/filter-select'
import { FilterValue } from '@shopbot/shared'

export default function ListScreen() {
	const theme = useTheme()
	const filter: FilterValue[] = [
		{ id: 'any', label: 'Any Store' },
		{ id: '1', label: 'Safeway' },
		{ id: '2', label: 'Kroger' },
		{ id: '3', label: 'PGA Tour Superstore' },
	]

	return (
		<SafeAreaView
			edges={['top', 'left', 'right']}
			style={{ flex: 1, backgroundColor: theme.background.val }}
		>
			<YStack flex={1} gap='4' p='5' backgroundColor='background'>
				<H1 className=''>Shopping List</H1>
				<XStack gap='3' style={{ alignItems: 'center' }}>
					<FilterSelect label='Store' defaultValue='any' values={filter} />
				</XStack>
			</YStack>
		</SafeAreaView>
	)
}
