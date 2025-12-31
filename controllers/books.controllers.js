import { books } from "../models/books.models.js";
import { reviews } from "../models/review.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";


//getting all the books
const getAllBooks = async (req ,res) => {
  const allBooks = await books.find({});
  if (!allBooks)
    throw new ApiError(400, "Unable to fetch all the books at the time");
  res.status(200).json( new ApiResponse(200,allBooks,"displaying all the books"));
};


//getting the books by their ISBN
const getBooksByISBN = async(req,res) => {
    const  {isbn} = req.params.isbn.trim();
    const bookExists = await books.findOne({
        isbn
    });
    if(!bookExists) throw new ApiError(401,"There was an error while fetching the books with this ISBN id");

    return res.status(200)
              .json(new ApiResponse(200,bookExists,"Books with the given ISBN id has been fetched successfully"));

}

const getBooksbyAuthor = async(req,res) => {
    const author = req.params.author.trim();
    if(!author) throw new ApiError(401,"Please provide the author name");

const booksAvailable = await books.find({
      authorName: new RegExp(author, "i"),
    });
    ;

    if(!booksAvailable) throw new ApiError("401","Unable to find the books at the moment");

    return res
              .status(200)
              .json(new ApiResponse(200,booksAvailable,`Books by ${author} have been displayed`));
}

const getBooksbyTitle = async (req,res) => {
    const title = req.params.title.trim();

     const booksByTitle = await books.find({
      bookName: new RegExp(`^${title}$`, "i"),
    });
  

    try {
    
        if(booksByTitle.length===0) return res
                                    .status(200)
                                    .json(new ApiResponse(400,null,`there does not exist any  book with title ${title}`));  
                                    
       return  res.status(200).json(new ApiResponse(200, booksByTitle, "Books by title"));
    } catch (error) {
        console.log("Unable to fetch books with tile",error);
        throw new ApiError(401,"Unable to fetch books with title");      
    }
}









export {getAllBooks , getBooksByISBN , getBooksbyAuthor , getBooksbyTitle};





