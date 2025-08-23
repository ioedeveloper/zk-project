// ============================================================================
// FIELD OVERFLOW EDGE CASE TEST IN NOIR
// 
// This circuit tests how Noir handles field arithmetic overflow:
// - Tests operations near the bn128 curve prime field boundary
// - Prime p = 21888242871839275222246405745257275088548364400416034343698204186575808495617
// - Tests addition, multiplication, and subtraction near field limits
// - Demonstrates field arithmetic wrapping behavior
// ============================================================================

use dep::std;

fn main(a: Field, b: Field) -> pub Field {
    // Test field arithmetic near the prime field boundary
    // The bn128 curve prime is very large, so we test operations that could overflow
    
    // Test addition near field boundary
    let near_max = 21888242871839275222246405745257275088548364400416034343698204186575808495616; // p-1
    
    // Test what happens when we add values near the field boundary
    let overflow_test1 = near_max + a;
    
    // Test multiplication near field boundary
    let overflow_test2 = near_max * b;
    
    // Test subtraction that could go below zero (wraps around)
    let underflow_test = a - b;
    
    // Test field arithmetic with large intermediate values
    let large_intermediate = (near_max + 1) * (near_max - 1);
    
    // Combine all results
    let final_sum = overflow_test1 + overflow_test2 + underflow_test + large_intermediate;
    
    final_sum
}
