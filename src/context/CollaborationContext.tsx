import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

// Definindo o tipo para o contexto de colaboração
interface CollaborationContextType {
  isEditMode: boolean;
  toggleEditMode: () => void;
  currentEditor: string | null;
  setCurrentEditor: (editor: string | null) => void;
  comments: Comment[];
  addComment: (comment: Omit<Comment, 'id' | 'timestamp'>) => void;
  deleteComment: (id: string) => void;
  pendingChanges: boolean;
  markChangesPending: () => void;
  markChangesSaved: () => void;
}

// Tipo para comentários
interface Comment {
  id: string;
  artworkId?: string;
  elementId?: string;
  author: string;
  content: string;
  timestamp: number;
  resolved: boolean;
}

// Criando o contexto com valores padrão
const CollaborationContext = createContext<CollaborationContextType>({
  isEditMode: false,
  toggleEditMode: () => {},
  currentEditor: null,
  setCurrentEditor: () => {},
  comments: [],
  addComment: () => {},
  deleteComment: () => {},
  pendingChanges: false,
  markChangesPending: () => {},
  markChangesSaved: () => {},
});

// Hook personalizado para usar o contexto de colaboração
export const useCollaboration = () => useContext(CollaborationContext);

// Props para o provedor de colaboração
interface CollaborationProviderProps {
  children: ReactNode;
}

// Provedor de colaboração
export const CollaborationProvider = ({ children }: CollaborationProviderProps) => {
  // Estados para o modo de edição e colaboração
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentEditor, setCurrentEditor] = useState<string | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [pendingChanges, setPendingChanges] = useState(false);

  // Carregar comentários do localStorage ao iniciar
  useEffect(() => {
    const savedComments = localStorage.getItem('minucias_comments');
    if (savedComments) {
      try {
        setComments(JSON.parse(savedComments));
      } catch (error) {
        console.error('Erro ao carregar comentários:', error);
      }
    }
  }, []);

  // Salvar comentários no localStorage quando mudarem
  useEffect(() => {
    localStorage.setItem('minucias_comments', JSON.stringify(comments));
  }, [comments]);

  // Função para alternar o modo de edição
  const toggleEditMode = () => {
    setIsEditMode(prev => !prev);
    
    // Se estiver saindo do modo de edição, verificar se há mudanças pendentes
    if (isEditMode && pendingChanges) {
      if (confirm('Existem mudanças não salvas. Deseja sair do modo de edição mesmo assim?')) {
        setPendingChanges(false);
      } else {
        setIsEditMode(true); // Manter no modo de edição
        return;
      }
    }
    
    // Limpar editor atual ao sair do modo de edição
    if (isEditMode) {
      setCurrentEditor(null);
    }
  };

  // Função para adicionar um comentário
  const addComment = (comment: Omit<Comment, 'id' | 'timestamp'>) => {
    const newComment: Comment = {
      ...comment,
      id: `comment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      resolved: false,
    };
    
    setComments(prev => [...prev, newComment]);
  };

  // Função para excluir um comentário
  const deleteComment = (id: string) => {
    setComments(prev => prev.filter(comment => comment.id !== id));
  };

  // Funções para gerenciar mudanças pendentes
  const markChangesPending = () => setPendingChanges(true);
  const markChangesSaved = () => setPendingChanges(false);

  // Valor do contexto
  const contextValue: CollaborationContextType = {
    isEditMode,
    toggleEditMode,
    currentEditor,
    setCurrentEditor,
    comments,
    addComment,
    deleteComment,
    pendingChanges,
    markChangesPending,
    markChangesSaved,
  };

  return (
    <CollaborationContext.Provider value={contextValue}>
      {children}
    </CollaborationContext.Provider>
  );
};
