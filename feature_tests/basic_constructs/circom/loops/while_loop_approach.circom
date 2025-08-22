pragma circom 2.0.0;

// ============================================================================
// WHILE LOOP APPROACH IN CIRCOM
// 
// This circuit implements loop logic using a while loop pattern:
// - Uses component-based approach to simulate while loop
// - Iterates through array elements using recursive components
// - Demonstrates while loop constraint generation
// ============================================================================

template WhileLoopApproach() {
    signal input arr[5];  // Input array of 5 elements
    signal output sum;    // Output sum
    
    // Use component-based approach to simulate while loop
    component accumulator = ArrayAccumulator();
    accumulator.arr <== arr;
    sum <== accumulator.sum;
}

// ============================================================================
// ARRAY ACCUMULATOR COMPONENT (SIMULATES WHILE LOOP)
// ============================================================================

template ArrayAccumulator() {
    signal input arr[5];
    signal output sum;
    
    // Simulate while loop using recursive component pattern
    component step1 = AccumulationStep();
    component step2 = AccumulationStep();
    component step3 = AccumulationStep();
    component step4 = AccumulationStep();
    component step5 = AccumulationStep();
    
    // Connect the accumulation steps
    step1.in_val <== 0;
    step1.arr_val <== arr[0];
    
    step2.in_val <== step1.out_val;
    step2.arr_val <== arr[1];
    
    step3.in_val <== step2.out_val;
    step3.arr_val <== arr[2];
    
    step4.in_val <== step3.out_val;
    step4.arr_val <== arr[3];
    
    step5.in_val <== step4.out_val;
    step5.arr_val <== arr[4];
    
    sum <== step5.out_val;
}

// ============================================================================
// ACCUMULATION STEP COMPONENT
// ============================================================================

template AccumulationStep() {
    signal input in_val;
    signal input arr_val;
    signal output out_val;
    
    out_val <== in_val + arr_val;
}

// ============================================================================
// MAIN COMPONENT FOR TESTING
// ============================================================================

component main { public [arr] } = WhileLoopApproach();
