import mongoose,{Schema} from "mongoose";





const reviewSchema = new Schema({
    bookId : {
        type : Schema.Types.ObjectId,
        ref : "Books",
        required : true
    },
    userId : {
        type : Schema.Types.ObjectId,
        ref : "Users",
        required : true
    },
    review : {
        type : String,
        required : true
    }
});

const reviews = mongoose.model("reviews",reviewSchema);

export {reviews};
