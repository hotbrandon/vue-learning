import AppButton from './AppButton.js'

export default {
    components: {
        AppButton,
    },
    template:`
     <div class="mt-8 border border-1 rounded p-4">
        <form class="flex gap-2" @submit.prevent="handleSubmit">
            <input type="text" placeholder="new assignment..." class="bg-white text-black" v-model="newAssignment" />
            <AppButton type="primary">Add</AppButton>
        </form>
    </div>`,
    data() {
        return {
            newAssignment:'',
        }
    },
    methods: {
        handleSubmit(event){
            if (!this.newAssignment){
             return
            }
            this.$emit('add-assignment', this.newAssignment);
            this.newAssignment = '';
           
        }
            
    }
}