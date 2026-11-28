import express from 'express';
import CommentController from './controllers/CommentController';
import TtsController from './controllers/TtsController';

const routes = express.Router();
const commentController = new CommentController();
const ttsController = new TtsController();

// Comentários
routes.post('/create/comment', commentController.createComment);
routes.get('/get/allcomments', commentController.getAllComments);

// Text to Speech (IBM Watson) — a chave fica só no backend
routes.get('/synthesize', ttsController.synthesize);

export default routes;
