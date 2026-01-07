const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
    documentName: { type: String, required: true },
    caseId: { type: String, required: true },
    status: { type: String, required: true },
});

const Document = mongoose.model('Document', DocumentSchema);

module.exports = Document;
