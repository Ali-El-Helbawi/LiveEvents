import React from 'react';
import {
  renderWithProviders,
  fireEvent,
} from '../../../__tests__/utils/testUtils';
import { Input } from '../Input';

describe('Input', () => {
  it('renders correctly', () => {
    const { getByPlaceholderText } = renderWithProviders(
      <Input placeholder="Enter text" />,
    );
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });

  it('renders with label', () => {
    const { getByText, getByPlaceholderText } = renderWithProviders(
      <Input label="Email" placeholder="Enter email" />,
    );
    expect(getByText('Email')).toBeTruthy();
    expect(getByPlaceholderText('Enter email')).toBeTruthy();
  });

  it('displays error message when error prop is provided', () => {
    const { getByText } = renderWithProviders(
      <Input label="Email" error="Invalid email" />,
    );
    expect(getByText('Invalid email')).toBeTruthy();
  });

  it('calls onChangeText when text is entered', () => {
    const mockOnChangeText = jest.fn();
    const { getByPlaceholderText } = renderWithProviders(
      <Input placeholder="Enter text" onChangeText={mockOnChangeText} />,
    );
    const input = getByPlaceholderText('Enter text');
    fireEvent.changeText(input, 'test input');
    expect(mockOnChangeText).toHaveBeenCalledWith('test input');
  });

  it('applies error styling when error is present', () => {
    const { getByPlaceholderText } = renderWithProviders(
      <Input placeholder="Enter text" error="Error message" />,
    );
    const input = getByPlaceholderText('Enter text');
    expect(input).toBeTruthy();
  });

  it('applies custom container style', () => {
    const customStyle = { marginBottom: 20 };
    const { getByPlaceholderText } = renderWithProviders(
      <Input placeholder="Enter text" containerStyle={customStyle} />,
    );
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });

  it('applies custom input style', () => {
    const customStyle = { fontSize: 18 };
    const { getByPlaceholderText } = renderWithProviders(
      <Input placeholder="Enter text" style={customStyle} />,
    );
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });

  it('handles all TextInput props', () => {
    const { getByPlaceholderText } = renderWithProviders(
      <Input
        placeholder="Enter text"
        secureTextEntry
        keyboardType="email-address"
        autoCapitalize="none"
      />,
    );
    const input = getByPlaceholderText('Enter text');
    expect(input).toBeTruthy();
  });

  it('does not show error when error prop is not provided', () => {
    const { queryByText } = renderWithProviders(
      <Input label="Email" placeholder="Enter email" />,
    );
    expect(queryByText(/error/i)).toBeNull();
  });

  it('renders without label when label prop is not provided', () => {
    const { queryByText, getByPlaceholderText } = renderWithProviders(
      <Input placeholder="Enter text" />,
    );
    expect(queryByText(/label/i)).toBeNull();
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });
});
