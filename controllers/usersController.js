const { body, validationResult, query } = require("express-validator");
const usersStorage = require("../storages/usersStorage");

const alphaErr = "must only contain letters.";
const lengthErr = "must be between 1 and 10 characters.";

const validateUser = [
    body("firstName")
        .trim()
        .isAlpha()
        .withMessage(`First name ${alphaErr}`)
        .isLength({ min: 1, max: 10 })
        .withMessage(`First name ${lengthErr}`),
    body("lastName")
        .trim()
        .isAlpha()
        .withMessage(`Last name ${alphaErr}`)
        .isLength({ min: 1, max: 10 })
        .withMessage(`Last name ${lengthErr}`),
    body("email").isEmail().withMessage("Incorrect email format"),
    body("age")
        .optional({ checkFalsy: true })
        .isInt({ min: 18, max: 120 })
        .withMessage("Age must be between 18 and 120"),
    body("bio")
        .optional({ checkFalsy: true })
        .isLength({ max: 200 })
        .withMessage("Bio must be less than 200 characters"),
];

// We can pass an entire array of middleware validations to our controller.
exports.usersCreatePost = [
    validateUser,
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("createUser", {
                title: "Create user",
                errors: errors.array(),
            });
        }
        const { firstName, lastName, age, email, bio } = req.body;
        usersStorage.addUser({ firstName, lastName, age, email, bio });
        res.redirect("/");
    },
];

exports.usersListGet = (req, res) => {
    res.render("index", {
        title: "User list",
        users: usersStorage.getUsers(),
    });
};

exports.usersCreateGet = (req, res) => {
    res.render("createUser", {
        title: "Create user",
    });
};

exports.usersUpdateGet = (req, res) => {
    const user = usersStorage.getUser(req.params.id);
    res.render("updateUser", {
        title: "Update user",
        user: user,
    });
};

exports.usersUpdatePost = [
    validateUser,
    (req, res) => {
        const user = usersStorage.getUser(req.params.id);
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("updateUser", {
                title: "Update user",
                user: user,
                errors: errors.array(),
            });
        }
        const { firstName, lastName, age, email, bio } = req.body;
        usersStorage.updateUser(req.params.id, {
            firstName,
            lastName,
            age,
            email,
            bio,
        });
        res.redirect("/");
    },
];

exports.usersDeletePost = (req, res) => {
    usersStorage.deleteUser(req.params.id);
    res.redirect("/");
};

exports.usersSearch = (req, res) => {
    res.render("searchResults", {
        title: "Search Results",
        searchResult: usersStorage.searchUser(req.query.query),
    });
};
