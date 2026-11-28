import { Request, Response } from 'express';
import TextToSpeechV1 from 'ibm-watson/text-to-speech/v1';
import { IamAuthenticator } from 'ibm-watson/auth';

// As credenciais do Watson ficam apenas no servidor (variáveis de ambiente),
// nunca expostas ao navegador.
const apikey = process.env.WATSON_TTS_APIKEY || '';
const serviceUrl = process.env.WATSON_TTS_URL || '';

const textToSpeech =
  apikey && serviceUrl
    ? new TextToSpeechV1({
        authenticator: new IamAuthenticator({ apikey }),
        serviceUrl,
      })
    : null;

export default class TtsController {
  // GET /synthesize?text=...
  async synthesize(request: Request, response: Response) {
    if (!textToSpeech) {
      return response
        .status(503)
        .json({ error: 'Serviço de Text to Speech não configurado no servidor.' });
    }

    const text = String(request.query.text || '');
    if (!text.trim()) {
      return response.status(400).json({ error: 'O parâmetro "text" é obrigatório.' });
    }

    try {
      const { result } = await textToSpeech.synthesize({
        text,
        accept: 'audio/ogg',
        voice: 'pt-BR_IsabelaV3Voice',
      });

      response.set('Content-Type', 'audio/ogg');
      result.pipe(response);
    } catch (err) {
      console.error('Erro no Watson TTS:', err);
      return response.status(502).json({ error: 'Falha ao gerar o áudio.' });
    }
  }
}
