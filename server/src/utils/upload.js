import multer from 'multer';

const avatarTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const resourceTypes = new Set(['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const filter = allowed => (_req, file, cb) => {
	if (allowed.has(file.mimetype)) return cb(null, true);
	return cb(new Error('Invalid file type'));
};

export const avatarUpload = multer({ storage: multer.memoryStorage(), fileFilter: filter(avatarTypes) });
export const resourceUpload = multer({ storage: multer.memoryStorage(), fileFilter: filter(resourceTypes) });