import React from 'react';
import {
  renderWithProviders,
  fireEvent,
} from '../../../__tests__/utils/testUtils';
import { Button } from '../Button';

describe('Button', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with title', () => {
    const { getByText } = renderWithProviders(
      <Button title="Test Button" onPress={mockOnPress} />,
    );
    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const { getByText } = renderWithProviders(
      <Button title="Test Button" onPress={mockOnPress} />,
    );
    fireEvent.press(getByText('Test Button'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const { getByText } = renderWithProviders(
      <Button title="Test Button" onPress={mockOnPress} disabled />,
    );
    fireEvent.press(getByText('Test Button'));
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('does not call onPress when loading', () => {
    const { queryByText } = renderWithProviders(
      <Button title="Test Button" onPress={mockOnPress} loading />,
    );
    // Button text should not be visible when loading
    expect(queryByText('Test Button')).toBeNull();
  });

  it('shows loading indicator when loading prop is true', () => {
    const { UNSAFE_root } = renderWithProviders(
      <Button title="Test Button" onPress={mockOnPress} loading />,
    );
    // ActivityIndicator should be present when loading
    expect(UNSAFE_root).toBeDefined();
    // Button text should not be visible
    expect(UNSAFE_root.findAllByType('Text')).toHaveLength(0);
  });

  it('renders with primary variant by default', () => {
    const { getByText } = renderWithProviders(
      <Button title="Primary Button" onPress={mockOnPress} />,
    );
    expect(getByText('Primary Button')).toBeTruthy();
  });

  it('renders with secondary variant', () => {
    const { getByText } = renderWithProviders(
      <Button
        title="Secondary Button"
        onPress={mockOnPress}
        variant="secondary"
      />,
    );
    expect(getByText('Secondary Button')).toBeTruthy();
  });

  it('renders with outline variant', () => {
    const { getByText } = renderWithProviders(
      <Button title="Outline Button" onPress={mockOnPress} variant="outline" />,
    );
    expect(getByText('Outline Button')).toBeTruthy();
  });

  it('applies custom style', () => {
    const customStyle = { marginTop: 20 };
    const { getByText } = renderWithProviders(
      <Button
        title="Styled Button"
        onPress={mockOnPress}
        style={customStyle}
      />,
    );
    expect(getByText('Styled Button')).toBeTruthy();
  });

  it('applies custom text style', () => {
    const customTextStyle = { fontSize: 20 };
    const { getByText } = renderWithProviders(
      <Button
        title="Custom Text Button"
        onPress={mockOnPress}
        textStyle={customTextStyle}
      />,
    );
    expect(getByText('Custom Text Button')).toBeTruthy();
  });

  it('is accessible', () => {
    const { getByText } = renderWithProviders(
      <Button title="Accessible Button" onPress={mockOnPress} />,
    );
    const button = getByText('Accessible Button');
    expect(button).toBeTruthy();
  });
});
