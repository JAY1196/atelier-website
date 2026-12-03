/**
 * Centered editorial layout container with generous horizontal gutters.
 */
export function Container({ children, className = '', as: Component = 'div' }) {
  return (
    <Component className={`mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </Component>
  );
}
