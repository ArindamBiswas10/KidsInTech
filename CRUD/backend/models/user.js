const { Schema, model } = require('mongoose');
const ObjectId = Schema.Types.ObjectId;

const userSchema = new Schema({
    userId: {
        type: ObjectId,
        required: true,
    },
    firstName: {
        type: String,
        required: true,
        minlength: 1
    },
    lastName: {
        type: String,
        required: true,
        minlength: 1
    },
});

module.exports = model('User', userSchema);
