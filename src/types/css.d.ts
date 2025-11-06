declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '../src/styles/globals.css';
declare module '@/styles/globals.css';
declare module '@/index.css';

