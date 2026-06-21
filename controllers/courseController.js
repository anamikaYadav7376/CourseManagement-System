const Course = require("../models/course");

// Home page
exports.home = (req, res) => {
    res.render("Home.ejs");
};

// GET ALL COURSES
exports.getCourses = async (req, res) => {
    const allCourses = await Course.find();
    res.render("course.ejs", { allCourses });
};

// INSERT PAGE
exports.insertPage = (req, res) => {
    res.render("form");
};

// CREATE COURSE
exports.createCourse = async (req, res) => {
    await Course.create(req.body);
    res.redirect("/getdata"); 
};

// EDIT PAGE
exports.editPage = async (req, res) => {
    const data = await Course.findById(req.params.id);
    res.render("update", { data });
};

// UPDATE COURSE
exports.updateCourse = async (req, res) => {
    await Course.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/getdata");
};

// DELETE COURSE
exports.deleteCourse = async (req, res) => {
    await Course.findByIdAndDelete(req.params.id);
    res.redirect("/getdata");
};

// SEARCH COURSE
exports.searchCourse = async (req, res) => {
    const keyword = req.query.q;

    const courses = await Course.find({
        courseName: { $regex: keyword, $options: "i" }
    });

    res.render("searchCourse", { allCourses: courses });
};
