export default {
    template:`
    <li class="p-2">
        <label class="flex items-center justify-between gap-2">
        {{ assignment.id }} {{ assignment.name }}
            <input  type="checkbox" v-model="assignment.complete" />
        </label>
    </li>
    `,
    props: {
        assignment: {
            required: true,
            type: Object,
        }
    }
}