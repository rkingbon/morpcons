declare module 'virtual:morpcons-free/*';

declare module 'virtual:morpcons-paid' {
  const bundles: Record<string, string>;
  export default bundles;
}
