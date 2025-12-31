import { Router } from "express";
const router = Router();
import {
  getAllBooks,
  getBooksbyAuthor,
  getBooksbyTitle,
  getBooksByISBN,  
  
} from "./controllers/books.controllers.js";
import { getBookReview , addReview , modifyReview , deleteReview} from "./controllers/reviews.controllers.js";
import { registerUser , logInUser } from "./controllers/users.controllers.js";

//task for getting all the books
router.route("/books").get(getAllBooks);
router.get("/books/isbn/:isbn", getBooksByISBN);
router.route("/books/author/:author").get(getBooksbyAuthor);
router.route("/books/title/:title").get(getBooksbyTitle);
router.route("/books/:id").get(getBookReview);

// routes for performing operations on the users
router.route("/users/register").post(registerUser);
router.route("/users/logIn").post(logInUser);

//  routes for adding the reviews and updating the existing review  , these routes are only for the logged in user.. The unauthenticated users will not be able to access these routes
router.route("/users/review/add/:id").post(addReview);
router.route("/users/review/modify/:id").patch(modifyReview);

router.route("/users/review/delete/:id").delete(deleteReview);

export { router };
