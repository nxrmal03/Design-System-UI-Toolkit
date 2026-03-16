import type { Preview } from '@storybook/react-vite'
import '../src/lib/styles/tokens.css'
import '../src/lib/styles/base.css'

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    },
    backgrounds: {
      default: 'App',
      values: [
        { name: 'App', value: 'var(--ds-color-bg)' },
        { name: 'Surface', value: 'var(--ds-color-surface)' }
      ]
    }
  }
};

export default preview;