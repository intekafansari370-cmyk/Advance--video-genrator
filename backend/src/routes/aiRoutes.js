const express = require('express');
const router = express.Router();
const logger = require('../utils/logger');

const aiController = {
  generateFromText: (req, res) => {
    try {
      const { prompt, duration = 8, model = 'google-veo-3', resolution = '1080p' } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
      }
      logger.info(`AI video generation requested: ${model}`);
      res.status(202).json({
        jobId: 'ai-' + Date.now(),
        model,
        prompt,
        duration,
        resolution,
        status: 'processing',
        message: 'AI video generation started'
      });
    } catch (error) {
      logger.error('Error in AI video generation:', error);
      res.status(500).json({ error: error.message });
    }
  },

  getModels: (req, res) => {
    try {
      logger.info('Fetching available AI models');
      const models = [
        { id: 'google-veo-3', name: 'Google Veo 3', maxDuration: 8, maxResolution: '1080p' },
        { id: 'runway-gen3', name: 'Runway Gen-3', maxDuration: 10, maxResolution: '1080p' },
        { id: 'openai-sora', name: 'OpenAI Sora', maxDuration: 60, maxResolution: '1920x1080' },
        { id: 'kling-ai', name: 'Kling AI', maxDuration: 5, maxResolution: '1080p' }
      ];
      res.json({ models });
    } catch (error) {
      logger.error('Error fetching AI models:', error);
      res.status(500).json({ error: error.message });
    }
  },

  getJobStatus: (req, res) => {
    try {
      const { jobId } = req.params;
      logger.info(`Getting AI job status: ${jobId}`);
      res.json({ jobId, status: 'processing', progress: 65 });
    } catch (error) {
      logger.error('Error getting AI job status:', error);
      res.status(500).json({ error: error.message });
    }
  },

  enhanceVideo: (req, res) => {
    try {
      const { videoId, enhancement = 'upscale', targetResolution = '4K' } = req.body;
      if (!videoId) {
        return res.status(400).json({ error: 'Video ID is required' });
      }
      logger.info(`AI video enhancement requested: ${videoId}`);
      res.status(202).json({
        jobId: 'enhance-' + Date.now(),
        videoId,
        enhancement,
        targetResolution,
        status: 'processing',
        message: 'Video enhancement started'
      });
    } catch (error) {
      logger.error('Error enhancing video:', error);
      res.status(500).json({ error: error.message });
    }
  }
};

router.post('/generate/text', aiController.generateFromText);
router.get('/models', aiController.getModels);
router.get('/jobs/:jobId/status', aiController.getJobStatus);
router.post('/enhance', aiController.enhanceVideo);

module.exports = router;