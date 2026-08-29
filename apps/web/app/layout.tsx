import './globals.css';
import type {ReactNode} from 'react';
export const metadata={title:'OpenTemplate Hub',description:'Free open-source templates'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
