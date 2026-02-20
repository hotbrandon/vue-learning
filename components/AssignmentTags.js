export default {
    props: {
        allTags: {
            type: Array,
            required: true,
        },
        selectedTags: {
            type: Array,
            required: true,
        },
    },

    template: `
        <div class="flex flex-wrap gap-2 mt-2">
            <button 
                @click="$emit('toggle-tags', tag);" 
                v-for="tag in allTags" 
                :key="tag" 
                :class="
                {
                    'border rounded-full px-4 py-2 text-xs': true,
                    'bg-blue-500 text-white': selectedTags.includes(tag),
                }"
            > {{ tag }} </button>
        </div>
    `,
}