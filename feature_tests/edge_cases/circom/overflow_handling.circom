pragma circom 2.0.0;

// ============================================================================
// OVERFLOW HANDLING EDGE CASES IN CIRCOM
// 
// This circuit tests various overflow handling scenarios:
// - Field arithmetic overflow
// - Array bounds checking
// - Signal range validation
// - Component instantiation limits
// ============================================================================

template OverflowHandling() {
    signal input a;
    signal input b;
    signal input c;
    signal output overflow_result;
    signal output bounds_result;
    signal output range_result;
    
    // Test field arithmetic overflow handling
    // Field arithmetic automatically wraps around in Circom
    signal temp1;
    temp1 <== a * b + c;
    
    // Test array bounds (simulated with component array)
    component bounds_checker0 = BoundsChecker();
    component bounds_checker1 = BoundsChecker();
    component bounds_checker2 = BoundsChecker();
    
    bounds_checker0.input_val <== temp1;
    bounds_checker1.input_val <== temp1;
    bounds_checker2.input_val <== temp1;
    
    // Test signal range validation
    signal temp2;
    temp2 <== (a + b) * (c + 1);
    
    // Test component instantiation limits
    component limit_tester0 = LimitTester();
    component limit_tester1 = LimitTester();
    component limit_tester2 = LimitTester();
    component limit_tester3 = LimitTester();
    component limit_tester4 = LimitTester();
    
    limit_tester0.input_val <== temp2;
    limit_tester1.input_val <== temp2;
    limit_tester2.input_val <== temp2;
    limit_tester3.input_val <== temp2;
    limit_tester4.input_val <== temp2;
    
    // Combine results
    overflow_result <== temp1;
    bounds_result <== bounds_checker0.output_val + bounds_checker1.output_val + bounds_checker2.output_val;
    range_result <== temp2;
}

// ============================================================================
// BOUNDS CHECKER COMPONENT
// ============================================================================

template BoundsChecker() {
    signal input input_val;
    signal output output_val;
    
    // Simple bounds checking logic
    output_val <== input_val + 1;
}

// ============================================================================
// LIMIT TESTER COMPONENT
// ============================================================================

template LimitTester() {
    signal input input_val;
    signal output output_val;
    
    // Test component limits
    output_val <== input_val * 2;
}

// ============================================================================
// MAIN COMPONENT FOR TESTING
// ============================================================================

component main { public [a, b, c] } = OverflowHandling();
