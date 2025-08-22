// ============================================================================
// WHILE LOOP APPROACH IN NOIR
// 
// This circuit implements loop logic using a different pattern:
// - Uses manual iteration to simulate while loop behavior
// - Accumulates sum of array elements using explicit steps
// - Demonstrates alternative to while loop constraint generation
// ============================================================================

fn while_loop_approach(arr: [Field; 5]) -> Field {
    let mut sum = 0;
    
    // Simulate while loop using manual iteration
    // Step 1: Add first element
    sum = sum + arr[0];
    
    // Step 2: Add second element
    sum = sum + arr[1];
    
    // Step 3: Add third element
    sum = sum + arr[2];
    
    // Step 4: Add fourth element
    sum = sum + arr[3];
    
    // Step 5: Add fifth element
    sum = sum + arr[4];
    
    sum
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(arr: [Field; 5]) -> pub Field {
    while_loop_approach(arr)
}
