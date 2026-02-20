import AssignmentItem from './AssignmentItem.js'
import AssignmentTags from './AssignmentTags.js';

export default {
    data() {
        return {
            selectedTags: [],
        }
    },
    components: {
        AssignmentItem,
        AssignmentTags,
    },
    template: `
    <div v-if="assignments.length" class="mt-8 border border-2 rounded p-4">
        <div class="flex justify-between items-center border-b">
            <h2 class="font-bold mb-2 text-xl">{{title}}</h2>
            {{ assignments.length }}
        </div>
        <AssignmentTags @toggle-tags="toggleTags" :allTags="allTags" :selectedTags="selectedTags" />
        <ul>
            <AssignmentItem v-for="assignment in assignmentsWithTags || assignments" :assignment="assignment" :key="assignment.id" />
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
    computed:{
        allTags(){
            let tags = [];
            if (this.assignments.length > 0){
                this.assignments.forEach(assignment => {
                    if(!assignment.tags) return;
                        assignment.tags.forEach(tag => {
                        if (!tags.includes(tag)){
                            tags.push(tag);
                        }
                    });
                });
            }
            console.log('allTags:', tags);
            return tags;
        },
        assignmentsWithTags(){
            if(this.selectedTags.length > 0) {
                return this.assignments.filter(assignment => {
                    if(!assignment.tags) return false;
                    return assignment.tags.some(tag => this.selectedTags.includes(tag));
                });
            }
        }
    },
    watch: {
        assignments() {
            this.selectedTags = this.selectedTags.filter(tag => this.allTags.includes(tag));
            console.log('watch - len of selectedTags:', this.selectedTags.length)
            console.log('watch - selectedTags:', this.selectedTags)
        }
    },
    methods: {
        toggleTags(tag){
            if (this.selectedTags.includes(tag)) {
                this.selectedTags = this.selectedTags.filter(t => t !== tag);
                return;
            }
            this.selectedTags.push(tag);
        },
    }
}