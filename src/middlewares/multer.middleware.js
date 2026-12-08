import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./public/temp");
    },

    filename: function (req, file, cb) {
        const suffix = Date.now() + "-" + Math.round(Math.random() * 1E9);

        cb(null, file.fieldname + "-" + suffix + path.extname(file.originalname));
    }
});

export const upload = multer({
    storage
});