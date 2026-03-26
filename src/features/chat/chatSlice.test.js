import chatReducer, {
  addUserMessage,
  addBotMessage,
  setLoading,
  setError,
  clearError,
  sendMessage,
} from './chatSlice';

describe('chatSlice reducers', () => {
  const initialState = {
    messages: [],
    loading: false,
    error: null,
  };

  it('should handle initial state', () => {
    expect(chatReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle addUserMessage', () => {
    const actual = chatReducer(initialState, addUserMessage({ role: 'user', content: 'Hello' }));
    expect(actual.messages).toEqual([{ role: 'user', content: 'Hello' }]);
  });

  it('should handle addBotMessage', () => {
    const actual = chatReducer(initialState, addBotMessage({ role: 'assistant', content: 'Hi there!' }));
    expect(actual.messages).toEqual([{ role: 'assistant', content: 'Hi there!' }]);
  });

  it('should handle setLoading', () => {
    const actual = chatReducer(initialState, setLoading(true));
    expect(actual.loading).toBe(true);
  });

  it('should handle setError', () => {
    const actual = chatReducer(initialState, setError('API Error'));
    expect(actual.error).toBe('API Error');
  });

  it('should handle clearError', () => {
    const stateWithError = { messages: [], loading: false, error: 'API Error' };
    const actual = chatReducer(stateWithError, clearError());
    expect(actual.error).toBeNull();
  });
});

describe('chatSlice async thunk (sendMessage)', () => {
  it('sets loading to true when pending', () => {
    const action = { type: sendMessage.pending.type };
    const state = chatReducer({ messages: [], loading: false, error: 'some error' }, action);
    expect(state).toEqual({
      messages: [],
      loading: true,
      error: null,
    });
  });

  it('adds bot message and sets loading to false when fulfilled', () => {
    const botMsg = { role: 'assistant', content: 'Hello from AI' };
    const action = { type: sendMessage.fulfilled.type, payload: botMsg };
    const state = chatReducer({ messages: [], loading: true, error: null }, action);
    expect(state).toEqual({
      messages: [botMsg],
      loading: false,
      error: null,
    });
  });

  it('sets error and sets loading to false when rejected', () => {
    const action = { type: sendMessage.rejected.type, payload: 'API Failed' };
    const state = chatReducer({ messages: [], loading: true, error: null }, action);
    expect(state).toEqual({
      messages: [],
      loading: false,
      error: 'API Failed',
    });
  });
});
