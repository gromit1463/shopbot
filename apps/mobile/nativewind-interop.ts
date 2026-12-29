import { cssInterop } from 'nativewind'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Pressable, View, ScrollView } from 'react-native'
import { Select, Text, XStack, YStack } from 'tamagui'
import Feather from '@expo/vector-icons/Feather'

type InteropComponent = React.ComponentType<any> | React.ForwardRefExoticComponent<any>

const components: InteropComponent[] = [
	SafeAreaView,
	YStack,
	Select.Viewport,
	Pressable,
	XStack,
	YStack,
	Feather,
	Text,
	View,
	ScrollView,
]

components.forEach((component) => {
	cssInterop(component, { className: 'style' })
})
