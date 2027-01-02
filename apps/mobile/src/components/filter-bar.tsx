import { useState } from 'react'
import type { FilterSpec } from '@shopbot/shared'
import { XStack } from 'tamagui'
import FilterSelect from './filter-select'

type FilterBarProps = {
	filters: FilterSpec[]
}

export default function FilterBar({ filters }: FilterBarProps) {
	const [openFilter, setOpenFilter] = useState<string | null>(null)

	return (
		<XStack gap={4}>
			{filters.map((f) => (
				<FilterSelect
					key={f.id}
					filterId={f.id}
					filterLabel={f.label}
					defaultValue='any'
					values={f.values}
					open={openFilter}
					onToggle={() => {
						setOpenFilter((current) => (current === f.id ? null : f.id))
					}}
					onClose={() => setOpenFilter(null)}
				/>
			))}
		</XStack>
	)
}
