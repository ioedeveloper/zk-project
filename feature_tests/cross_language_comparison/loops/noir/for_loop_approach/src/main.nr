// ============================================================================
// FOR LOOP APPROACH IN NOIR
// 
// This circuit implements loop logic using Noir's for loop:
// - Iterates through array elements using for loop
// - Accumulates sum of array elements
// - Demonstrates for loop constraint generation
// ============================================================================

fn for_loop_approach(arr: [Field; 5]) -> Field {
    let mut sum = 0;
    
    // Use for loop to sum array elements
    for i in 0..5 {
        sum = sum + arr[i];
    }
    
    sum
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(arr: [Field; 5]) -> pub Field {
    for_loop_approach(arr)
}
