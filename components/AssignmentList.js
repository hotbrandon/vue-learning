import AssignmentItem from './AssignmentItem.js'

export default {
    components: {
        AssignmentItem,
    },
    template: `
    <div v-if="assignments.length" class="mt-8 border border-2 rounded p-4">
        <h2 class="font-bold mb-2 text-xl">{{title}}</h2>
        <ul>
            <AssignmentItem v-for="assignment in assignments" :assignment="assignment" :key="assignment.id" />
        </ul>
    </div>
    `,
    props: {
        title: {
            type: String,
            required: true,
        },
        assignments: {
            type: Array,
            required: true,
        },
    },
}