import { render, screen, userEvent } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import App from '../App';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

beforeEach(() => AsyncStorage.clear());

it('switches language and ticks a step', async () => {
  const user = userEvent.setup();
  await render(<App />);
  expect(await screen.findByText('Settle in Manitoba')).toBeTruthy();

  await user.press(screen.getByTestId('lang-fr'));
  expect(screen.getByText("S'installer au Manitoba")).toBeTruthy();

  await user.press(screen.getByTestId('step-sin'));
  expect(screen.getByTestId('progress-label')).toHaveTextContent('1/12 terminées');
});

it('shows due dates once a valid arrival date is typed', async () => {
  const user = userEvent.setup();
  await render(<App />);
  await screen.findByText('Settle in Manitoba');
  await user.type(screen.getByTestId('arrival-input'), '2027-03-15');
  expect(screen.getByText(/2027-03-18/)).toBeTruthy();
});
