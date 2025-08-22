// ============================================================================
// ADVANCED GENERIC TYPES IN NOIR
// 
// This circuit demonstrates advanced Noir features:
// - Complex function compositions
// - Advanced array operations
// - Type-safe operations with Field
// - Complex mathematical computations
// ============================================================================

// Advanced numeric processor
fn advanced_processor(input: Field, factor: Field) -> Field {
    let doubled = input + input;
    let squared = doubled * doubled;
    let result = squared * factor;
    result
}

// Advanced array processor
fn advanced_array_processor(arr: [Field; 4], factor: Field) -> Field {
    let mut result = arr[0];
    
    for i in 1..4 {
        result = result + arr[i];
    }
    
    result * factor
}

// Complex mathematical operations
fn complex_math_operations(a: Field, b: Field, c: Field) -> Field {
    let temp1 = a * b;
    let temp2 = b + c;
    let temp3 = temp1 * temp2;
    let result = temp3 + a;
    result
}

// Advanced field arithmetic
fn advanced_field_arithmetic(a: Field, b: Field, c: Field, d: Field) -> Field {
    let sum_ab = a + b;
    let product_cd = c * d;
    let combined = sum_ab * product_cd;
    let final_result = combined + (a * b) + (c + d);
    final_result
}

// Main function demonstrating advanced features
fn main(a: Field, b: Field, c: Field, d: Field) -> pub (Field, Field, Field, Field) {
    // Test advanced processor
    let result1 = advanced_processor(a, b);
    
    // Test advanced array processor
    let arr = [a, b, c, d];
    let result2 = advanced_array_processor(arr, c);
    
    // Test complex math operations
    let result3 = complex_math_operations(a, b, c);
    
    // Test advanced field arithmetic
    let result4 = advanced_field_arithmetic(a, b, c, d);
    
    (result1, result2, result3, result4)
}
