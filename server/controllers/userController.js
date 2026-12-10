const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const User = require("../models/userModel");

const path = require("path");
const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(path.dirname(__dirname), "/public/avatars"));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
        const filename = "avatar" + "-" + uniqueSuffix + file.originalname.toLowerCase().trim().replaceAll(" ", "_");
        cb(null, filename);
    },
});

exports.upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        if (file.mimetype.startsWith("image/")) return cb(null, true);

        return cb(null);
    },
});

exports.getUser = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.user.id);

    if (!user) return next(new AppError("No user found.", 404));

    return res.status(200).json({ status: "success", data: { user } });
});

exports.updateUser = catchAsync(async (req, res, next) => {
    const body = { ...req.body };
    if (req.file) body.avatar = req.file.filename;

    const updatedUser = await User.findByIdAndUpdate(req.user._id, body, { new: true, runValidators: true });

    return res.status(200).json({
        status: "success",
        updatedUser,
    });
});

exports.updatePassword = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.user._id).select("+password");

    if (!(await user.comparePasswords(req.body.currentPassword, user.password)))
        return next(new AppError("Incorrect Password", 401));

    if (req.body.newPassword !== req.body.confirmPassword) return next(new AppError("Paswords don't match", 400));

    user.password = req.body.newPassword;
    await user.save();

    return res.status(200).json({
        status: "success",
    });
});
