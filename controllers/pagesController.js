// controllers/pagesController.js

exports.getHomePage = (req, res) => {
    res.render('home', {
        title: 'Home'
    });
};

exports.getProductsPage = (req, res) => {
    res.render('products', {
        title: 'Products'
    });
};

exports.getLabsPage = (req, res) => {
    res.render('labs', {
        title: 'Labs'
    });
};

exports.getLoginPage = (req, res) => {
    // If user is already logged in, redirect to home
    if (req.session.user) {
        return res.redirect('/');
    }
    res.render('login', {
        title: 'Login'
    });
};

exports.getRegisterPage = (req, res) => {
    // If user is already logged in, redirect to home
    if (req.session.user) {
        return res.redirect('/');
    }
    res.render('register', {
        title: 'Register'
    });
};
