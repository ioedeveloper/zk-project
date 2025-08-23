// ============================================================================
// LOOP CONSTRAINT INFINITY EDGE CASE TEST IN NOIR
// 
// This circuit tests how Noir handles loops that generate:
// - Large numbers of constraints through iteration
// - Intermediate values that approach the prime field boundary
// - Accumulation operations that could overflow
// - Loop-based constraint generation near field limits
// ============================================================================

use dep::std;

fn main(a: Field, b: Field) -> pub Field {
    // Use a loop to generate constraints and test field arithmetic
    // This will create many constraints through iteration
    
    let mut accumulator = a;
    let mut multiplier = 1;
    
    // Loop that generates constraints for each iteration
    // This will create many constraints, testing Noir's constraint generation
    for i in 0..100000000000 {
        // Generate constraints for each step
        multiplier = multiplier * 2;
        accumulator = accumulator + (a * multiplier);
    }
    
    // Test multiplication with accumulated values
    let large_product = accumulator * b;
    
    // Test addition with values near field boundary
    let near_max = 21888242871839275222246405745257275088548364400416034343698204186575808495616; // p-1
    
    // Combine loop result with field boundary operations
    let result = large_product + near_max + accumulator;
    
    result
}
