/** Imitates ByRef. Value wrapper that allows switching of the value. */
export type Ref<T> = { current?: T; };

/**
 * Creates a new reference.
 * @param value 
 * @returns 
 */
export function ref<T>(value?: T): Ref<T> 
{
    return {         
        current: value 
    };
}

/**
 * Returns the current value of the reference.
 * @param ref 
 * @returns 
 */
export function deref<T>(ref: Ref<T>): T | undefined
{
    return ref.current;
}

/**
 * Replaces the referenced value with the result of the mutator.
 * @param ref 
 * @param mutator 
 */
export function reref<T>(ref: Ref<T>, mutator: (value?: T) => T): void
{
    ref.current = mutator(ref.current);
}

/**
 * Clear the current value.
 * @param ref 
 */
export function freeref<T>(ref: Ref<T>): void
{
    ref.current = undefined;
}