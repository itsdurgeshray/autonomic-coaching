import { RootDocument, rootMetadata, rootViewport } from '@/components/layout/RootDocument';
import '@/styles/ds.css';

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument>
      <div className="app-root">{children}</div>
    </RootDocument>
  );
}
