const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
    caseId: String,
    clientName: String,
    caseType: String,
    status: String
});

const Case = mongoose.model('Case', caseSchema);

module.exports = Case;
