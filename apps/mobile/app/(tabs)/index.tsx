import { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { H1, XStack, useTheme, YStack } from 'tamagui'
import { FilterSpec } from '@shopbot/shared'
import FilterBar from '../../src/components/filter-bar'

export default function ListScreen() {
	const theme = useTheme()
	const filters: FilterSpec[] = [
		{
			id: 'store',
			label: 'Stores',
			values: [
				{ id: 'any', label: 'Any Store' },
				{ id: '1', label: 'Safeway' },
				{ id: '2', label: 'Kroger' },
				{ id: '3', label: 'PGA Tour Superstore' },
			],
		},
	]

	return (
		<SafeAreaView
			edges={['top', 'left', 'right']}
			style={{ flex: 1, backgroundColor: theme.background.val }}
		>
			<YStack flex={1} gap='4' p='5' backgroundColor='background'>
				<H1 className=''>Shopping List</H1>
				<XStack gap='3' style={{ alignItems: 'center' }}>
					<FilterBar filters={filters} />
				</XStack>
			</YStack>
		</SafeAreaView>
	)
}
