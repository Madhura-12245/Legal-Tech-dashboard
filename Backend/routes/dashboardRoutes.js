const express = require('express');

const Document = require('../models/Document');
const Case = require('../models/case');

const router = express.Router();

// GET /cases - fetch all cases
router.get('/cases', async (req, res) => {
  try {
    const cases = await Case.find();
    res.json(cases);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch cases.' });
  }
});

// GET /cases/:id - fetch single case
router.get('/cases/:id', async (req, res) => {
  try {
    const foundCase = await Case.findById(req.params.id);
    if (!foundCase) return res.status(404).json({ error: 'Case not found.' });
    res.json(foundCase);
  } catch (err) {
    res.status(400).json({ error: 'Invalid case id.' });
  }
});

// POST /cases - create a new case
router.post('/cases', async (req, res) => {
  try {
    const createdCase = await Case.create(req.body);
    res.status(201).json(createdCase);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create case.', details: err.message });
  }
});

// PUT /cases/:id - update a case
router.put('/cases/:id', async (req, res) => {
  try {
    const updatedCase = await Case.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedCase) return res.status(404).json({ error: 'Case not found.' });
    res.json(updatedCase);
  } catch (err) {
    res.status(400).json({ error: 'Failed to update case.', details: err.message });
  }
});

// DELETE /cases/:id - delete a case
router.delete('/cases/:id', async (req, res) => {
  try {
    const deletedCase = await Case.findByIdAndDelete(req.params.id);
    if (!deletedCase) return res.status(404).json({ error: 'Case not found.' });
    res.json({ message: 'Case deleted successfully.' });
  } catch (err) {
    res.status(400).json({ error: 'Failed to delete case.', details: err.message });
  }
});

// GET /documents - fetch all documents
router.get('/documents', async (req, res) => {
  try {
    const documents = await Document.find();
    res.json(documents);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch documents.' });
  }
});

// GET /documents/:id - fetch single document
router.get('/documents/:id', async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);
    if (!document) return res.status(404).json({ error: 'Document not found.' });
    res.json(document);
  } catch (err) {
    res.status(400).json({ error: 'Invalid document id.' });
  }
});

// POST /documents - create a new document
router.post('/documents', async (req, res) => {
  try {
    const createdDocument = await Document.create(req.body);
    res.status(201).json(createdDocument);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create document.', details: err.message });
  }
});

// PUT /documents/:id - update a document
router.put('/documents/:id', async (req, res) => {
  try {
    const updatedDocument = await Document.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedDocument) return res.status(404).json({ error: 'Document not found.' });
    res.json(updatedDocument);
  } catch (err) {
    res.status(400).json({ error: 'Failed to update document.', details: err.message });
  }
});

// DELETE /documents/:id - delete a document
router.delete('/documents/:id', async (req, res) => {
  try {
    const deletedDocument = await Document.findByIdAndDelete(req.params.id);
    if (!deletedDocument) return res.status(404).json({ error: 'Document not found.' });
    res.json({ message: 'Document deleted successfully.' });
  } catch (err) {
    res.status(400).json({ error: 'Failed to delete document.', details: err.message });
  }
});

module.exports = router;
