// ============================================================================
// NOIR NATIVE OVERFLOW HANDLING IMPLEMENTATION
// 
// This is Noir's native overflow handling approach:
// - Native field arithmetic
// - Built-in overflow handling
// - Array bounds checking
// - For cross-language comparison
// ============================================================================

fn noir_native_overflow(a: Field, b: Field, c: Field) -> [Field; 3] {
    // Use Noir's native field arithmetic with automatic overflow handling
    let temp1 = a * b + c;
    
    // Use native array operations with bounds checking
    let mut arr = [0; 5];
    arr[0] = temp1;
    arr[1] = temp1 * 2;
    arr[2] = temp1 * 3;
    arr[3] = temp1 * 4;
    arr[4] = temp1 * 5;
    
    // Use native function calls with recursion
    let result1 = native_deep_call(temp1, 0);
    let result2 = native_deep_call(temp1 * 2, 0);
    let result3 = native_deep_call(temp1 * 3, 0);
    
    [result1, result2, result3]
}

// ============================================================================
// NATIVE DEEP FUNCTION CALL
// ============================================================================

fn native_deep_call(input: Field, depth: u32) -> Field {
    if depth >= 10 {
        return input;
    }
    
    let next_input = input * 2 + 1;
    native_deep_call(next_input, depth + 1)
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(a: Field, b: Field, c: Field) -> pub [Field; 3] {
    noir_native_overflow(a, b, c)
}
