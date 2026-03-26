import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import chatReducer from './chatSlice';
import ChatBox from './ChatBox';

// Mock the chatAPI to prevent actual network calls during tests
jest.mock('./chatAPI', () => ({
  fetchChatCompletion: jest.fn(),
}));

import { fetchChatCompletion } from './chatAPI';

const createTestStore = (preloadedState) =>
  configureStore({
    reducer: { chat: chatReducer },
    preloadedState,
  });

describe('ChatBox Component', () => {
  let store;

  beforeEach(() => {
    store = createTestStore({
      chat: { messages: [], loading: false, error: null },
    });
    jest.clearAllMocks();
  });

  const renderWithProvider = (component, testStore = store) => {
    return render(<Provider store={testStore}>{component}</Provider>);
  };

  it('renders ChatBox completely', () => {
    renderWithProvider(<ChatBox />);
    
    expect(screen.getByText('Sales Assistant AI')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Type a message...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });

  it('renders initial welcome message when no messages are present', () => {
    renderWithProvider(<ChatBox />);
    expect(screen.getByText('Welcome to AI Chatbox')).toBeInTheDocument();
  });

  it('allows user to type in MessageInput and send message', async () => {
    fetchChatCompletion.mockResolvedValueOnce({
      choices: [{ message: { role: 'assistant', content: 'Hello! How can I help?' } }],
    });

    renderWithProvider(<ChatBox />);

    const input = screen.getByPlaceholderText('Type a message...');
    const sendButton = screen.getByRole('button', { name: /send message/i });

    // Type a message
    fireEvent.change(input, { target: { value: 'Hi there' } });
    expect(input.value).toBe('Hi there');
    expect(sendButton).not.toBeDisabled();

    // Send the message
    fireEvent.click(sendButton);

    // Input should be cleared
    expect(input.value).toBe('');

    // Optimistically rendered user message
    expect(screen.getByText('Hi there')).toBeInTheDocument();

    // The mock API returns 'Hello! How can I help?'
    await waitFor(() => {
      expect(screen.getByText('Hello! How can I help?')).toBeInTheDocument();
    });
  });

  it('shows loading spinner when fetching', () => {
    store = createTestStore({
      chat: { messages: [], loading: true, error: null },
    });
    renderWithProvider(<ChatBox />, store);
    
    expect(screen.getByTestId('loader')).toBeInTheDocument();
  });

  it('displays error UI if API fails', () => {
    store = createTestStore({
      chat: { messages: [], loading: false, error: 'Network Error' },
    });
    renderWithProvider(<ChatBox />, store);
    
    expect(screen.getByText('Network Error')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });

  it('clears error when retry is clicked', async () => {
    store = createTestStore({
      chat: { messages: [], loading: false, error: 'Network Error' },
    });

    renderWithProvider(<ChatBox />, store);
    
    const retryButton = screen.getByRole('button', { name: /retry/i });
    fireEvent.click(retryButton);

    const updatedState = store.getState().chat;
    expect(updatedState.error).toBeNull();
  });
});
