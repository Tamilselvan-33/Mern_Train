const multer = require('multer');
const path = require('path');


const storage = multer.memoryStorage();

const field_rules = {
    profileImage: {
        extensions: ['.jpg', '.jpeg', '.png', '.webp'],
        mimeTypes: ["image/jpeg", "image/png", "image/webp"],
        error: 'Only image files (jpg, jpeg, png, webp) are allowed for profileImage!'
    },
    txtFile: {
        extensions: ['.txt'],
        mimeTypes: ["text/plain"],
        error: 'Only text files (txt) are allowed for txtFile!'
    },
    pptFile: {
        extensions: ['.ppt', '.pptx'],
        mimeTypes: [
            "application/vnd.ms-powerpoint",
            "application/vnd.openxmlformats-officedocument.presentationml.presentation"
        ],
        error: 'Only presentation files (ppt, pptx) are allowed for pptFile!'
    }
};

const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const rule = field_rules[file.fieldname];

    if (!rule) {
        return cb(new Error(`Unexpected upload field: ${file.fieldname}`), false);
    }

    if (rule.extensions.includes(ext) && rule.mimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error(rule.error), false);
    }
};

const upload = multer({
    storage: storage,
    limits : {
        fileSize: 5 * 1024 * 1024 ,
        files : 3
    },
    fileFilter: fileFilter
});

module.exports = upload;

