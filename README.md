# CourseManagement-System


# CourseMS - Course Management System 🎓

CourseMS is a full-stack, lightweight web application designed to help administrative teams catalog, track, update, and manage training programs. Built using Node.js, Express, MongoDB (via Mongoose), and EJS templates, this system follows clean architectural principles to achieve rapid, decoupled database operations.

---

## 🏗 System Architecture & Directory Layout

The codebase follows the strict **Model-View-Controller (MVC)** software pattern to segregate database management logic, endpoint processing routing, and frontend template render structures.

```text
├── config/
│   └── db.js                 # Database Connection Configuration
├── controllers/
│   └── courseController.js   # Main Application Business Logic
├── models/
│   └── course.js             # Mongoose Schema/Blueprint Definition
├── routes/
│   └── courseRoutes.js       # HTTP URL Endpoint Mappings
├── public/                   # Client-Facing Static Assets Folder
│   ├── courseStyle.css       # Data Grid View Stylesheet
│   ├── formStyle.css         # Creation Page Stylesheet
│   ├── homeStyle.css         # Landing Dashboard Stylesheet
│   └── updateStyle.css       # Modification View Stylesheet
├── views/                    # EJS Dynamic Template Views
│   ├── Home.ejs              # Project Landing Dashboard
│   ├── course.ejs            # Complete Catalog Grid Layout
│   ├── form.ejs              # Dynamic Entry Creation Form
│   └── update.ejs            # Records Updating Structure
├── app.js                    # Base Application Initialization Hub
├── package.json              # System Dependency Definitions
└── README.md                 # Documentation


🔄 Lifecycle Data Flow (How Data Moves)
Understanding data execution paths inside CourseMS helps map how the browser communicates with your server ecosystem:

