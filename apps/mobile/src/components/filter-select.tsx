import type { FilterValue, FilterSelectRef } from '@shopbot/shared'
import { useEffect, useRef, useState } from 'react'
import {
	Pressable,
	ScrollView,
	StyleSheet,
	useWindowDimensions,
	View,
} from 'react-native'
import { Portal, Text, XStack, YStack, useTheme } from 'tamagui'
import Feather from '@expo/vector-icons/Feather'
import { useColorScheme } from 'nativewind'

type FilterSelectProps = {
	filterId: string
	filterLabel: string
	defaultValue: string
	values: FilterValue[]
	open: string | null
	onToggle?: () => void
	onClose?: () => void
}

const ROW_HEIGHT = 44
const MAX_VISIBLE_ROWS = 6
const SCREEN_GUTTER = 8

export default function FilterSelect({
	filterId,
	filterLabel,
	defaultValue,
	values,
	open,
	onToggle,
	onClose,
}: FilterSelectProps) {
	const theme = useTheme()
	const { colorScheme } = useColorScheme()

	const [selected, setSelected] = useState<FilterValue[]>([])

	const { height: screenHeight, width: screenWidth } = useWindowDimensions()
	const triggerRef = useRef<React.ComponentRef<typeof Pressable>>(null)
	const [anchor, setAnchor] = useState({ x: 0, y: 0, width: 0, height: 0 })

	const triggerColors =
		colorScheme === 'dark'
			? open === filterId
				? { background: '#fff', foreground: '#000', border: '#fff' }
				: { background: '#1c1b1e', foreground: '#fff', border: '#aaa' }
			: open === filterId
				? { background: '#000', foreground: '#fff', border: 'transparent' }
				: { background: '#ddd', foreground: '#000', border: 'transparent' }

	const menuHeight: number = Math.min(values.length, MAX_VISIBLE_ROWS) * ROW_HEIGHT
	const left: number = Math.max(
		SCREEN_GUTTER,
		Math.min(anchor.x, screenWidth - anchor.width - SCREEN_GUTTER)
	)
	const belowTop: number = anchor.y + anchor.height + 4
	const maxMenuWidth: number = screenWidth - left - SCREEN_GUTTER
	const top: number =
		belowTop + menuHeight <= screenHeight - SCREEN_GUTTER
			? belowTop
			: Math.max(SCREEN_GUTTER, anchor.y - menuHeight - 4)

	useEffect(() => {
		triggerRef.current?.measureInWindow((x, y, width, height) => {
			setAnchor({ x, y, width, height })
		})
	}, [open])

	const toggleValue = (value: FilterValue) => {
		setSelected((current) => {
			if (value.id === 'any') {
				return []
			} else {
				let next: FilterValue[]

				if (current.some((item) => item.id === value.id)) {
					next = current.filter((item) => item.id !== value.id)
				} else {
					next = [...current, value]
				}

				return next
			}
		})
	}

	return (
		<>
			<Pressable
				className='flex-1'
				ref={triggerRef}
				accessibilityRole='button'
				accessibilityLabel={filterLabel}
				accessibilityState={{ expanded: open === filterId }}
				onPress={() => {
					if (open === filterId) {
						onClose?.()
					} else {
						onToggle?.()
					}
				}}
			>
				<XStack
					className='px-4 py-2 rounded-[20px]'
					gap={2}
					style={{
						width: '100%',
						alignItems: 'center',
						justifyContent: 'space-between',
						backgroundColor: triggerColors.background,
						borderWidth: 1,
						borderColor: triggerColors.border,
						borderRadius: 20,
					}}
				>
					<Text style={{ color: triggerColors.foreground }}>
						{filterLabel} ({selected.length})
					</Text>
					<Feather name='chevron-down' size={16} color={triggerColors.foreground} />
				</XStack>
			</Pressable>

			{open === filterId && (
				<Portal>
					<View pointerEvents='box-none' style={StyleSheet.absoluteFill}>
						<View
							style={{
								flex: 1,
								position: 'absolute',
								left,
								top,
								alignSelf: 'flex-start',
								minWidth: anchor.width,
								maxWidth: maxMenuWidth,
								maxHeight: menuHeight,
								zIndex: 1,
								shadowColor: theme.color.val,
								shadowOpacity: 0.18,
								shadowRadius: 12,
								shadowOffset: { width: 0, height: 5 },
								elevation: 8,
							}}
						>
							<YStack
								className='border-0 rounded-lg dark:border dark:border-filter-border-dark'
								style={{
									backgroundColor: theme.background.val,
								}}
							>
								<ScrollView className='rounded-lg'>
									{values.map((value) => {
										let isSelected = false

										if (selected.length === 0 && value.id == 'any') {
											isSelected = true
										} else if (selected.length > 0) {
											isSelected = selected.some(
												(item) => item.id === value.id
											)
										}

										return (
											<Pressable
												key={value.id}
												accessibilityRole='checkbox'
												accessibilityState={{ checked: isSelected }}
												accessibilityLabel={value.label}
												onPress={() => toggleValue(value)}
											>
												<XStack
													className='px-3 py-1'
													style={{
														alignItems: 'center',
														justifyContent: 'space-between',
														minHeight: ROW_HEIGHT,
														paddingHorizontal: 12,
														backgroundColor: theme.background.val,
													}}
												>
													<Text className='pr-3'>{value.label}</Text>
													<View
														style={{
															width: 22,
															alignItems: 'center',
															justifyContent: 'center',
														}}
													>
														{isSelected && (
															<Feather
																name='check'
																size={18}
																color={theme.color.val}
															/>
														)}
													</View>
												</XStack>
											</Pressable>
										)
									})}
								</ScrollView>
							</YStack>
						</View>
					</View>
				</Portal>
			)}
		</>
	)
}
