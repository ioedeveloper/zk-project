// ============================================================================
// WHILE LOOP APPROACH IN NOIR
// 
// This circuit implements loop logic using Noir's while loop:
// - Iterates through array elements using while loop
// - Accumulates sum of array elements
// - Demonstrates while loop constraint generation
// ============================================================================

fn while_loop_approach(arr: [Field; 5]) -> Field {
    let mut sum = 0;
    let mut i = 0;
    
    // Use while loop to sum array elements
    while i < 5 {
        sum = sum + arr[i];
        i = i + 1;
    }
    
    sum
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(arr: [Field; 5]) -> pub Field {
    while_loop_approach(arr)
}
