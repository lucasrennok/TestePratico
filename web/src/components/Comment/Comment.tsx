import React, { useRef, useState } from 'react';
import api from '../../services/api';
import './styles.css';

interface CommentProps {
  texto: string;
  id: string;
}

const Comment: React.FC<CommentProps> = (props) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [loading, setLoading] = useState(false);

  // Pede o áudio ao backend, que fala com o IBM Watson usando a chave que
  // fica só no servidor. O front nunca vê a credencial.
  async function ouvirComentario() {
    // Se o áudio já foi carregado antes, apenas toca de novo.
    if (audioRef.current) {
      audioRef.current.play();
      return;
    }

    try {
      setLoading(true);
      const response = await api.get('/synthesize', {
        params: { text: props.texto },
        responseType: 'blob',
      });

      const url = URL.createObjectURL(response.data);
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.play();
    } catch (err) {
      console.error('Erro ao reproduzir o comentário:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="comentarios">
      <h3>{props.texto}</h3>
      <button onClick={ouvirComentario} disabled={loading}>
        {loading ? 'Carregando...' : 'Ouvir'}
      </button>
    </div>
  );
};

export default Comment;
