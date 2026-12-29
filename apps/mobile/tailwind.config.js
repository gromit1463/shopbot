/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./app/**/*.{js,jsx,ts,tsx}',
		'./components/**/*.{js,jsx,ts,tsx}',
		'./src/**/*.{js,jsx,ts,tsx}',
	],
	presets: [require('nativewind/preset')],
	theme: {
		extend: {
			colors: {
				'fg-light': '#000',
				'bg-light': '#fff',
				'fg-dark': '#fff',
				'bg-dark': '#1c1b1e',
				'filter-bg-light': '#fff',
				'filter-border-dark': '#aaa',
			},
		},
	},
	plugins: [],
}
