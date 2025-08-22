// ============================================================================
// CIRCOM-STYLE LOOP IMPLEMENTATION
// 
// This is a Noir implementation that mimics Circom's for loop approach:
// - Uses for loop like Circom
// - Same array summation logic
// - For cross-language comparison
// ============================================================================

fn circom_style_loop(arr: [Field; 5]) -> Field {
    let mut sum = 0;
    
    // Use for loop to sum array elements (like Circom)
    for i in 0..5 {
        sum = sum + arr[i];
    }
    
    sum
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(arr: [Field; 5]) -> pub Field {
    circom_style_loop(arr)
}
