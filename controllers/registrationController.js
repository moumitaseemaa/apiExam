const registrationController = (req, res) => {
    const { username, email, password, phone } = req.body;

    let errors = {
        username: "",
        email: "",
        password: "",
        phone: "",
    };

    // ======== Username Validation ========= //
    if (!username) {
        errors.username = "Username is required";
    } else {
        if (username.length < 3) {
            errors.username = "Username must be at least 3 characters";
        }
        if (username.length > 50) {
            errors.username = "Username is too long";
        }
    }

    // ======== Email Validation ========= //
    if (!email) {
        errors.email = "Email is required";
    } else {
        const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!pattern.test(email)) {
            errors.email = "Please enter a valid email";
        }
    }

    // ======== Password Validation ========= //
    if (!password) {
        errors.password = "Password is required";
    } else {
        if (password.length < 6) {
            errors.password = "Password must be at least 6 characters";
        }
        if (password.length > 50) {
            errors.password = "Password is too long";
        }
    }

    // ======== Phone Validation ========= //
    if (!phone) {
        errors.phone = "Phone number is required";
    } else {
        if (phone.length !== 11) {
            errors.phone = "Phone number must be 11 digits";
        }
        if (!phone.startsWith("01")) {
            errors.phone = "Phone number must start with 01";
        }
    }

    // ======== Send Response ========= //
    if (errors.username || errors.email || errors.phone || errors.password) {
        res.send({ errors })
    } else {
        res.send({
            Success: {
                username,
                email,
                phone,
                password
            }
        })
    }
};

module.exports = registrationController;
