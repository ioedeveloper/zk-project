pragma circom 2.0.0;

// ============================================================================
// CONSTRAINT COMPLEXITY EDGE CASES IN CIRCOM
// 
// This circuit tests constraint complexity scenarios:
// - High-degree polynomial constraints
// - Non-quadratic constraint handling
// - Signal interaction complexity
// - Template constraint limits
// ============================================================================

template ConstraintComplexity() {
    signal input a;
    signal input b;
    signal input c;
    signal input d;
    signal output result1;
    signal output result2;
    signal output result3;
    
    // Test high-degree polynomial constraints
    signal temp1;
    signal temp1_1;
    signal temp1_2;
    temp1_1 <== a * b;
    temp1_2 <== c * d;
    temp1 <== temp1_1 * temp1_2;
    
    // Test non-quadratic constraint handling
    signal temp2;
    signal temp2_1;
    signal temp2_2;
    temp2_1 <== a * b;
    temp2_2 <== c * d;
    temp2 <== temp2_1 + temp2_2;
    
    // Test signal interaction complexity
    signal temp3;
    temp3 <== (a + b) * (c + d);
    
    // Test template constraint limits with multiple components
    component complex1 = ComplexComponent();
    complex1.input1 <== temp1;
    complex1.input2 <== temp2;
    
    component complex2 = ComplexComponent();
    complex2.input1 <== temp2;
    complex2.input2 <== temp3;
    
    component complex3 = ComplexComponent();
    complex3.input1 <== temp3;
    complex3.input2 <== temp1;
    
    // Combine results
    result1 <== complex1.output_val + complex2.output_val;
    result2 <== complex2.output_val + complex3.output_val;
    result3 <== complex3.output_val + complex1.output_val;
}

// ============================================================================
// COMPLEX COMPONENT
// ============================================================================

template ComplexComponent() {
    signal input input1;
    signal input input2;
    signal output output_val;
    
    // Create complex constraint interactions
    signal temp1;
    temp1 <== input1 * input2;
    
    signal temp2;
    temp2 <== input1 + input2;
    
    signal temp3;
    temp3 <== temp1 * temp2;
    
    output_val <== temp3 + input1 + input2;
}

// ============================================================================
// MAIN COMPONENT FOR TESTING
// ============================================================================

component main { public [a, b, c, d] } = ConstraintComplexity();
