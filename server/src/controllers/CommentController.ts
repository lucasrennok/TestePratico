import { Request, Response } from 'express';
import db from '../database/connections';

export default class CommentController {
  async getAllComments(request: Request, response: Response) {
    try {
      const comentarios = await db('comentario')
        .select('texto')
        .orderBy('created_at', 'desc');

      return response.status(200).json({ comentarios });
    } catch (err) {
      console.error('Erro ao buscar comentários:', err);
      return response.status(500).json({ error: 'Falha ao buscar os comentários.' });
    }
  }

  async createComment(request: Request, response: Response) {
    const { comment } = request.body;

    if (comment === undefined || String(comment).trim() === '') {
      return response.status(400).json({ error: 'O comentário não pode ser vazio.' });
    }

    const trx = await db.transaction();

    try {
      await trx('comentario').insert({ texto: comment });
      await trx.commit();
      return response.status(201).send();
    } catch (err) {
      await trx.rollback();
      console.error('Erro ao criar comentário:', err);
      return response.status(400).send();
    }
  }
}
