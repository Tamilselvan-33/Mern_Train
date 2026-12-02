const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String ,
        required : true,
        trim : true,
        minlength: 2
    },
    course : {
        type : String,
        required : true,
        trim : true
    },

    year : {
        type : Number,
        required : true,
        min : 1,
        max : 4
    },
    profile_image: {
        type: String,
        default:" "
    },
    image_public_id: {
        type: String,
        default: " "
    },
    notes : {
        type : String,
        default : " "
    },

    ppt_file: {
        type: String,
        default: " "
    },
    ppt_public_id: {
        type: String,
        default: " "
    },
},
{
    timestamps : true
});

const Student = mongoose.model("Student" , studentSchema);

module.exports = Student;