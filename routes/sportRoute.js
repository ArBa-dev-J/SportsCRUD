import express from "express";
import { postSport, getAllSports, getTourById, deleteSport, updateSports  } from "../controller/sportsController.js"; 

const sportRoutes = express.Router();

//using route
sportRoutes.route("/").post(postSport).get(getAllSports);
sportRoutes.route("/:id").get(getTourById).delete(deleteSport).put(updateSports);

export default sportRoutes;