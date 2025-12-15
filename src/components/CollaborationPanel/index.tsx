import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useCollaboration } from '../../context/CollaborationContext';
import './CollaborationPanel.css';

const CollaborationPanel = () => {
  const panelRef = useRef<HTMLDivElement>(null);
  const commentInputRef = useRef<HTMLTextAreaElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [selectedArtwork, setSelectedArtwork] = useState<string | undefined>(undefined);
  
  const {
    isEditMode,
    toggleEditMode,
    currentEditor,
    setCurrentEditor,
    comments,
    addComment,
    deleteComment,
    pendingChanges,
    markChangesSaved
  } = useCollaboration();
  
  // Fechar o painel quando clicar fora dele
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
  
  // Focar no input de comentário quando o painel abrir
  useEffect(() => {
    if (isOpen && commentInputRef.current) {
      commentInputRef.current.focus();
    }
  }, [isOpen]);
  
  // Variantes para animação do painel
  const panelVariants = {
    closed: {
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    }
  };
  
  // Manipulador para envio de comentário
  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    addComment({
      artworkId: selectedArtwork,
      author: currentEditor || 'Anônimo',
      content: newComment.trim(),
      resolved: false
    });
    
    setNewComment('');
  };
  
  // Manipulador para mudança de seleção de obra
  const handleArtworkChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedArtwork(value === '' ? undefined : value);
  };
  
  // Filtrar comentários para a obra selecionada
  const filteredComments = selectedArtwork 
    ? comments.filter(comment => comment.artworkId === selectedArtwork)
    : comments;
  
  // Formatar data do comentário
  const formatCommentDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  return (
    <>
      <button 
        className={`collaboration-toggle-button ${pendingChanges ? 'pending' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Painel de colaboração"
        aria-expanded={isOpen}
      >
        <span className="collab-icon">💬</span>
        {pendingChanges && <span className="pending-indicator"></span>}
      </button>
      
      <motion.div 
        className="collaboration-panel"
        ref={panelRef}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={panelVariants}
      >
        <div className="panel-header">
          <h2>Colaboração</h2>
          <button 
            className="close-button"
            onClick={() => setIsOpen(false)}
            aria-label="Fechar painel de colaboração"
          >
            &times;
          </button>
        </div>
        
        <div className="panel-content">
          <div className="edit-mode-section">
            <div className="edit-mode-toggle">
              <label htmlFor="edit-mode">Modo de Edição</label>
              <button 
                id="edit-mode"
                className={`toggle-switch ${isEditMode ? 'active' : ''}`}
                onClick={toggleEditMode}
                aria-pressed={isEditMode}
              >
                <span className="toggle-slider"></span>
              </button>
            </div>
            
            {isEditMode && (
              <div className="editor-info">
                <label htmlFor="editor-name">Seu Nome:</label>
                <input 
                  type="text"
                  id="editor-name"
                  value={currentEditor || ''}
                  onChange={(e) => setCurrentEditor(e.target.value || null)}
                  placeholder="Digite seu nome"
                  className="editor-input"
                />
              </div>
            )}
            
            {pendingChanges && (
              <div className="pending-changes-alert">
                <span className="alert-icon">⚠️</span>
                <span>Existem mudanças não salvas</span>
                <button 
                  className="save-button"
                  onClick={markChangesSaved}
                >
                  Marcar como Salvo
                </button>
              </div>
            )}
          </div>
          
          <div className="comments-section">
            <h3>Comentários</h3>
            
            <div className="artwork-filter">
              <label htmlFor="artwork-select">Filtrar por Obra:</label>
              <select 
                id="artwork-select"
                value={selectedArtwork || ''}
                onChange={handleArtworkChange}
                className="artwork-select"
              >
                <option value="">Todas as Obras</option>
                <option value="1">Minúcia #1</option>
                <option value="2">Minúcia #2</option>
                <option value="3">Minúcia #3</option>
                {/* Adicionar mais opções conforme necessário */}
              </select>
            </div>
            
            <div className="comments-list">
              {filteredComments.length === 0 ? (
                <p className="no-comments">Nenhum comentário ainda.</p>
              ) : (
                filteredComments.map(comment => (
                  <div key={comment.id} className={`comment-item ${comment.resolved ? 'resolved' : ''}`}>
                    <div className="comment-header">
                      <span className="comment-author">{comment.author}</span>
                      <span className="comment-date">{formatCommentDate(comment.timestamp)}</span>
                    </div>
                    <div className="comment-content">{comment.content}</div>
                    <div className="comment-actions">
                      <button 
                        className="delete-comment"
                        onClick={() => deleteComment(comment.id)}
                        aria-label="Excluir comentário"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <form className="comment-form" onSubmit={handleSubmitComment}>
              <textarea 
                ref={commentInputRef}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Adicione um comentário..."
                className="comment-input"
                rows={3}
              />
              <button 
                type="submit"
                className="submit-comment"
                disabled={!newComment.trim()}
              >
                Enviar
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default CollaborationPanel;
