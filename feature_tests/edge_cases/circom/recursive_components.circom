pragma circom 2.0.0;

// ============================================================================
// RECURSIVE COMPONENTS EDGE CASES IN CIRCOM
// 
// This circuit tests recursive component scenarios:
// - Deep component nesting
// - Circular dependency prevention
// - Template recursion limits
// - Signal propagation depth
// ============================================================================

template RecursiveComponents() {
    signal input a;
    signal input b;
    signal output result;
    
    // Test deep component nesting
    component level1 = RecursiveLevel1();
    level1.input_val <== a;
    
    component level2 = RecursiveLevel2();
    level2.input_val <== level1.output_val;
    
    component level3 = RecursiveLevel3();
    level3.input_val <== level2.output_val;
    
    // Test signal propagation depth
    result <== level3.output_val + b;
}

// ============================================================================
// RECURSIVE LEVEL 1
// ============================================================================

template RecursiveLevel1() {
    signal input input_val;
    signal output output_val;
    
    component sub1 = SubComponent();
    sub1.input_val <== input_val;
    
    component sub2 = SubComponent();
    sub2.input_val <== sub1.output_val;
    
    output_val <== sub2.output_val;
}

// ============================================================================
// RECURSIVE LEVEL 2
// ============================================================================

template RecursiveLevel2() {
    signal input input_val;
    signal output output_val;
    
    component sub3 = SubComponent();
    sub3.input_val <== input_val;
    
    component sub4 = SubComponent();
    sub4.input_val <== sub3.output_val;
    
    component sub5 = SubComponent();
    sub5.input_val <== sub4.output_val;
    
    output_val <== sub5.output_val;
}

// ============================================================================
// RECURSIVE LEVEL 3
// ============================================================================

template RecursiveLevel3() {
    signal input input_val;
    signal output output_val;
    
    component sub6 = SubComponent();
    sub6.input_val <== input_val;
    
    component sub7 = SubComponent();
    sub7.input_val <== sub6.output_val;
    
    component sub8 = SubComponent();
    sub8.input_val <== sub7.output_val;
    
    component sub9 = SubComponent();
    sub9.input_val <== sub8.output_val;
    
    output_val <== sub9.output_val;
}

// ============================================================================
// SUB COMPONENT
// ============================================================================

template SubComponent() {
    signal input input_val;
    signal output output_val;
    
    // Simple transformation to avoid circular dependencies
    output_val <== input_val * 2 + 1;
}

// ============================================================================
// MAIN COMPONENT FOR TESTING
// ============================================================================

component main { public [a, b] } = RecursiveComponents();
