import React, { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { sendMessage, clearError } from './chatSlice';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';

const ChatBox = () => {
  const dispatch = useDispatch();
  const { messages, loading, error } = useSelector((state) => state.chat);

  const handleSendMessage = useCallback(
    (content) => {
      dispatch(sendMessage(content));
    },
    [dispatch]
  );

  const handleClearError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return (
    <div className="flex flex-col h-full max-h-[800px] w-full max-w-2xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100 flex-1 my-4 sm:my-8">
      {/* Header */}
      <div className="bg-gray-900 text-white p-4 shadow-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-lg shadow-inner">
            AI
          </div>
          <div>
            <h1 className="text-xl font-bold">Sales Assistant AI</h1>
            <p className="text-xs text-gray-300">Online &bull; Ready to help</p>
          </div>
        </div>
      </div>

      {/* Error Message area */}
      {error && (
        <div className="px-4 pt-4 bg-gray-50">
          <ErrorMessage message={error} onRetry={handleClearError} />
        </div>
      )}

      {/* Messages */}
      <MessageList messages={messages} />

      {/* Loading Indicator */}
      {loading && (
        <div className="bg-gray-50 pb-2">
          <Loader />
        </div>
      )}

      {/* Input */}
      <MessageInput onSend={handleSendMessage} loading={loading} />
    </div>
  );
};

export default React.memo(ChatBox);
