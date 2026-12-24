import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
const root = document.getElementById('root')!;
if ((window as { HASH?: boolean }).HASH) createRoot(root).render(<App initial={location.hash.slice(1) || '/'} hash />);
else hydrateRoot(root, <App initial={location.pathname} />);
