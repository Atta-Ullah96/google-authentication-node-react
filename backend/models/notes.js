import mongoose from 'mongoose'

const notesSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true ,

    },
    content:{
        type:String,
        required:true
    },
    userId : {
        type:mongoose.Schema.Types.ObjectId,
        ref:"USER"
    }
})

export const Notes = mongoose.model("NOTE" , notesSchema)