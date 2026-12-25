import { render, screen } from '@testing-library/react';

process.env.REACT_APP_FIREBASE_API_KEY ||= 'test-api-key';
process.env.REACT_APP_FIREBASE_PROJECT_ID ||= 'test-project';
// import は巻き上げられ、環境変数の設定より先に Firebase が初期化されるため require を使う
const App = require('./App').default;

test('ログインボタンが表示される', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /^ログイン.*Google/ })).toBeInTheDocument();
});
