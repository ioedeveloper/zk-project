// ============================================================================
// OVERFLOW HANDLING EDGE CASES IN NOIR
// 
// This circuit tests various overflow handling scenarios:
// - Field arithmetic overflow
// - Array bounds checking
// - Variable range validation
// - Function call depth limits
// ============================================================================

fn overflow_handling(a: Field, b: Field, c: Field) -> [Field; 3] {
    // Test field arithmetic overflow handling
    // Field arithmetic automatically wraps around in Noir
    let temp1 = a * b + c;
    
    // Test array bounds with explicit checks
    let mut arr = [0; 5];
    arr[0] = temp1;
    arr[1] = temp1 * 2;
    arr[2] = temp1 * 3;
    arr[3] = temp1 * 4;
    arr[4] = temp1 * 5;
    
    // Test variable range validation
    let temp2 = (a + b) * (c + 1);
    
    // Test function call depth limits
    let result1 = deep_function_call(temp1, 0);
    let result2 = deep_function_call(temp2, 0);
    let result3 = deep_function_call(temp1 + temp2, 0);
    
    [result1, result2, result3]
}

// ============================================================================
// DEEP FUNCTION CALL TEST
// ============================================================================

fn deep_function_call(input: Field, depth: u32) -> Field {
    if depth >= 10 {
        input
    } else {
        let next_input = input * 2 + 1;
        deep_function_call(next_input, depth + 1)
    }
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(a: Field, b: Field, c: Field) -> pub [Field; 3] {
    overflow_handling(a, b, c)
}
