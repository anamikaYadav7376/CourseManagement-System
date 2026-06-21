const express = require("express");
const router = express.Router();

const controller = require("../controllers/courseController.js");

router.get("/", controller.home);
router.get("/getdata" , controller.getCourses)

router.get("/addform", controller.insertPage);
router.post("/createdata", controller.createCourse);


router.get("/edit/:id", controller.editPage);
router.post("/update/:id", controller.updateCourse);

router.get("/delete/:id", controller.deleteCourse);
router.get("/search", controller.searchCourse);

module.exports = router;