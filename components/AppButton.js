export default {
        template: `
        <button 
            :class="
            {
                'text-white font-bold py-2 px-4 rounded': true,
                'bg-blue-500 hover:bg-blue-600': type === 'primary',
                'bg-gray-500 hover:bg-gray-600': type === 'secondary',
                'bg-red-500 hover:bg-red-600': type === 'danger',
                'bg-green-500 hover:bg-green-600': type === 'success',
                'bg-yellow-500 hover:bg-yellow-600': type === 'warning',
            }"
            :disabled="disabled">
            <slot />
        </button>
        `,
        props: {
            type: {
                type: String,
                default: 'primary',
            },
            disabled: {
                type: Boolean,
                default: false,
            },
        },
}