const express = require('express');
const router = express.Router();
const logger = require('../utils/logger');

const templateController = {
  list: (req, res) => {
    try {
      logger.info('Fetching available templates');
      const templates = [
        { id: 'rotating-cube', name: 'Rotating Cube', category: 'basic-3d', difficulty: 'beginner' },
        { id: 'particle-burst', name: 'Particle Burst', category: 'effects', difficulty: 'intermediate' },
        { id: 'text-reveal', name: 'Text Reveal', category: 'typography', difficulty: 'beginner' }
      ];
      res.json({ templates });
    } catch (error) {
      logger.error('Error fetching templates:', error);
      res.status(500).json({ error: error.message });
    }
  },

  getTemplate: (req, res) => {
    try {
      const { templateId } = req.params;
      logger.info(`Fetching template: ${templateId}`);
      res.json({ id: templateId, name: 'Template Name', category: 'category' });
    } catch (error) {
      logger.error('Error fetching template:', error);
      res.status(500).json({ error: error.message });
    }
  },

  createCustom: (req, res) => {
    try {
      const { name, scene, customizableParams } = req.body;
      if (!name) {
        return res.status(400).json({ error: 'Template name is required' });
      }
      logger.info(`Creating custom template: ${name}`);
      res.status(201).json({
        id: 'custom-' + Date.now(),
        name,
        category: 'custom',
        isCustom: true,
        createdAt: new Date()
      });
    } catch (error) {
      logger.error('Error creating custom template:', error);
      res.status(500).json({ error: error.message });
    }
  }
};

router.get('/', templateController.list);
router.get('/:templateId', templateController.getTemplate);
router.post('/', templateController.createCustom);

module.exports = router;