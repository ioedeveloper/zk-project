pragma circom 2.0.0;

// ============================================================================
// COMPONENT INHERITANCE PATTERNS IN CIRCOM
// 
// This circuit demonstrates advanced Circom component patterns:
// - Base template with common functionality
// - Derived components with specialized behavior
// - Template composition and inheritance
// - Signal routing through component hierarchies
// ============================================================================

template BaseProcessor() {
    signal input input_val;
    signal output output_val;
    
    // Common processing logic
    signal temp;
    temp <== input_val * 2;
    output_val <== temp;
}

template DerivedProcessor1() {
    signal input input_val;
    signal output output_val;
    
    // Use base processor functionality
    component base = BaseProcessor();
    base.input_val <== input_val;
    
    // Add specialized processing
    signal specialized;
    specialized <== base.output_val + 5;
    
    output_val <== specialized;
}

template DerivedProcessor2() {
    signal input input_val;
    signal output output_val;
    
    // Use base processor functionality
    component base = BaseProcessor();
    base.input_val <== input_val;
    
    // Add different specialized processing
    signal specialized;
    specialized <== base.output_val * 3;
    
    output_val <== specialized;
}

template AdvancedInheritance() {
    signal input a;
    signal input b;
    signal input c;
    signal output result1;
    signal output result2;
    signal output result3;
    
    // Create a hierarchy of processors
    component base_proc = BaseProcessor();
    component derived1 = DerivedProcessor1();
    component derived2 = DerivedProcessor2();
    
    // Process inputs through different inheritance paths
    base_proc.input_val <== a;
    derived1.input_val <== b;
    derived2.input_val <== c;
    
    // Combine results from different inheritance levels
    result1 <== base_proc.output_val;
    result2 <== derived1.output_val;
    result3 <== derived2.output_val;
}

// ============================================================================
// COMPOSITE INHERITANCE TEMPLATE
// ============================================================================

template CompositeInheritance() {
    signal input input_arr[3];
    signal output final_result;
    
    // Create a composite of different processor types
    component base_proc = BaseProcessor();
    component derived1_proc = DerivedProcessor1();
    component derived2_proc = DerivedProcessor2();
    
    // Process each input through different inheritance paths
    base_proc.input_val <== input_arr[0];
    derived1_proc.input_val <== input_arr[1];
    derived2_proc.input_val <== input_arr[2];
    
    // Aggregate results from inheritance hierarchy
    signal temp1;
    signal temp2;
    
    temp1 <== base_proc.output_val + derived1_proc.output_val;
    temp2 <== temp1 + derived2_proc.output_val;
    
    final_result <== temp2;
}

// ============================================================================
// MAIN COMPONENT FOR TESTING
// ============================================================================

component main { public [a, b, c] } = AdvancedInheritance();
