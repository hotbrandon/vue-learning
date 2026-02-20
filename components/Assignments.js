import AssignmentList from './AssignmentList.js'
import AssignmentCreate from './AssignmentCreate.js'

export default {
    components: {
        AssignmentList,
        AssignmentCreate,
    },
    template: `
    <div>
        <AssignmentList :assignments="inProgressAssignments" title="In Progress" />
        <AssignmentList :assignments="completedAssignments" title="Completed" />
    </div>
    <assignment-create @add-assignment="addAssignment" ></assignment-create>
    `,
    data() {
        return {
            newAssignment:'',
            assignments:[
                {id: 1, name: "read vue.js books", complete: false, tags:['vue', 'js'] },
                {id: 2, name: "read golang books", complete: false, tags:['go']},
                {id: 3, name: "study stock quotes", complete: false, tags:['stock'] },
                {id: 4, name: "pick up kids", complete: false },
                {id: 5, name: "grocery shopping", complete: false, tags:[] },
            ],
        }
    },

    computed:{
        inProgressAssignments(){
            return this.assignments.filter(assignment => !assignment.complete)
        },
        completedAssignments(){
            return this.assignments.filter(assignment => assignment.complete)
        }
    },
     methods: {
        addAssignment(assignment){
            this.assignments.push({
                id: this.assignments.length + 1,
                name: assignment,
                complete: false,
            })
           
        }
            
    }

}