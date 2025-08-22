// ============================================================================
// NOIR NATIVE LOOP IMPLEMENTATION
// 
// This is Noir's native loop approach:
// - Uses while loop for flexibility
// - Demonstrates Noir's loop capabilities
// - For cross-language comparison
// ============================================================================

fn noir_native_loop(arr: [Field; 5]) -> Field {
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
    noir_native_loop(arr)
}
